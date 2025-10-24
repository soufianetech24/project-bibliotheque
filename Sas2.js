const readline = require('readline-sync');

class Livre {
    constructor(id_livre, titre, auteur, annee) {
        this.id_livre = id_livre;
        this.titre = titre;
        this.auteur = auteur;
        this.annee = annee;
        this.disponible = true;
    }

    afficherDetails() {
        console.log(`
        Détails du Livre :
        - ID: ${this.id_livre}
        - Titre: ${this.titre}
        - Auteur: ${this.auteur}
        - Année: ${this.annee}
        - Disponible: ${this.disponible ? 'Oui' : 'Non'}
        `);
    }
}

class Abonne {
    constructor(id, nom, prenom, email) {
        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
    }

    afficherProfil() {
        console.log(`
        Profil de l'Abonné :
        - ID: ${this.id}
        - Nom: ${this.nom}
        - Prénom: ${this.prenom}
        - Email: ${this.email}
        `);
    }
}

class Emprunt {
    constructor(abonneId, id_livre) {
        this.abonneId = abonneId;
        this.id_livre = id_livre;
        this.dateEmprunt = new Date().toISOString().split('T')[0];
    }
}

class Bibliotheque {
    constructor() {
        this.livres = [];
        this.abonnes = [];
        this.emprunts = [];
    }

    // Méthodes pour les livres
    ajouterLivre() {
        const id_livre = readline.question("Entrez l'ID du livre : ");
        const titre = readline.question("Entrez le titre : ");
        const auteur = readline.question("Entrez l'auteur : ");
        const annee = parseInt(readline.question("Entrez l'année de publication : "));

        const livre = new Livre(id_livre, titre, auteur, annee);
        this.livres.push(livre);
        console.log("Livre ajouté avec succès !");
    }

    ajouterPlusieursLivres() {
        const nombre = parseInt(readline.question("Combien de livres voulez-vous ajouter ? "));
        
        for (let i = 0; i < nombre; i++) {
            console.log(`\nLivre ${i + 1} :`);
            this.ajouterLivre();
        }
    }

    afficherTousLivres() {
        if (this.livres.length === 0) {
            console.log("Aucun livre dans la bibliothèque.");
            return;
        }
        this.livres.forEach(livre => livre.afficherDetails());
    }

    trierLivresParTitre() {
        const ordre = readline.question("Trier par ordre (asc/desc) : ");
        
        this.livres.sort((a, b) => {
            return ordre === 'asc' 
                ? a.titre.localeCompare(b.titre) 
                : b.titre.localeCompare(a.titre);
        });

        this.afficherTousLivres();
    }

    trierLivresParAnnee() {
        this.livres.sort((a, b) => a.annee - b.annee);
        this.afficherTousLivres();
    }

    afficherLivresDisponibles() {
        const livresDispos = this.livres.filter(livre => livre.disponible);
        
        if (livresDispos.length === 0) {
            console.log("Aucun livre disponible.");
            return;
        }

        livresDispos.forEach(livre => livre.afficherDetails());
    }

    rechercherLivreParId() {
        const id = readline.question("Entrez l'ID du livre : ");
        const livre = this.livres.find(l => l.id_livre === id);

        if (livre) {
            livre.afficherDetails();
        } else {
            console.log("Livre non trouvé.");
        }
    }

    // Méthodes pour les abonnés
    ajouterAbonne() {
        const id = parseInt(readline.question("Entrez l'ID de l'abonné : "));
        const nom = readline.question("Entrez le nom : ");
        const prenom = readline.question("Entrez le prénom : ");
        const email = readline.question("Entrez l'email : ");

        const abonne = new Abonne(id, nom, prenom, email);
        this.abonnes.push(abonne);
        console.log("Abonné ajouté avec succès !");
    }

    afficherAbonnes() {
        if (this.abonnes.length === 0) {
            console.log("Aucun abonné enregistré.");
            return;
        }
        this.abonnes.forEach(abonne => abonne.afficherProfil());
    }

    // Méthodes pour les emprunts
    enregistrerEmprunt() {
        const abonneId = parseInt(readline.question("ID de l'abonné : "));
        const id_livre = readline.question("ID du livre : ");

        const abonne = this.abonnes.find(a => a.id === abonneId);
        const livre = this.livres.find(l => l.id_livre === id_livre);

        if (!abonne) {
            console.log("Abonné non trouvé.");
            return;
        }

        if (!livre) {
            console.log("Livre non trouvé.");
            return;
        }

        if (!livre.disponible) {
            console.log("Ce livre n'est pas disponible.");
            return;
        }

        const emprunt = new Emprunt(abonneId, id_livre);
        this.emprunts.push(emprunt);
        livre.disponible = false;

        console.log("Emprunt enregistré avec succès !");
    }

    enregistrerRetour() {
        const abonneId = parseInt(readline.question("ID de l'abonné : "));
        const id_livre = readline.question("ID du livre : ");

        const emprunt = this.emprunts.find(
            e => e.abonneId === abonneId && e.id_livre === id_livre
        );

        if (!emprunt) {
            console.log("Aucun emprunt correspondant trouvé.");
            return;
        }

        const livre = this.livres.find(l => l.id_livre === id_livre);
        livre.disponible = true;

        // Supprimer l'emprunt
        const index = this.emprunts.indexOf(emprunt);
        this.emprunts.splice(index, 1);

        console.log("Retour enregistré avec succès !");
    }

    afficherLivresEmpruntes() {
        const abonneId = parseInt(readline.question("ID de l'abonné : "));
        
        const empruntsAbonne = this.emprunts.filter(e => e.abonneId === abonneId);

        if (empruntsAbonne.length === 0) {
            console.log("Aucun livre emprunté par cet abonné.");
            return;
        }

        empruntsAbonne.forEach(emprunt => {
            const livre = this.livres.find(l => l.id_livre === emprunt.id_livre);
            console.log(`Livre emprunté : ${livre.titre}`);
        });
    }
}

function menuPrincipal() {
    const bibliotheque = new Bibliotheque();

    while (true) {
        console.log("\n--- Bibliothèque Municipale de Beni-Mellal ---");
        console.log("1. Introduire un livre");
        console.log("2. Ajouter plusieurs livres");
        console.log("3. Afficher tous les livres");
        console.log("4. Trier les livres par titre");
        console.log("5. Trier les livres par année");
        console.log("6. Afficher les livres disponibles");
        console.log("7. Rechercher un livre par ID");
        console.log("8. Ajouter un abonné");
        console.log("9. Afficher tous les abonnés");
        console.log("10. Enregistrer un emprunt");
        console.log("11. Enregistrer un retour");
        console.log("12. Afficher les livres empruntés par un abonné");
        console.log("0. Quitter");

        const choix = parseInt(readline.question("Votre choix : "));

        switch(choix) {
            case 1: bibliotheque.ajouterLivre(); break;
            case 2: bibliotheque.ajouterPlusieursLivres(); break;
            case 3: bibliotheque.afficherTousLivres(); break;
            case 4: bibliotheque.trierLivresParTitre(); break;
            case 5: bibliotheque.trierLivresParAnnee(); break;
            case 6: bibliotheque.afficherLivresDisponibles(); break;
            case 7: bibliotheque.rechercherLivreParId(); break;
            case 8: bibliotheque.ajouterAbonne(); break;
            case 9: bibliotheque.afficherAbonnes(); break;
            case 10: bibliotheque.enregistrerEmprunt(); break;
            case 11: bibliotheque.enregistrerRetour(); break;
            case 12: bibliotheque.afficherLivresEmpruntes(); break;
            case 0: 
                console.log("Au revoir !");
                return;
            default: 
                console.log("Choix invalide. Réessayez.");
        }

        readline.question("\nAppuyez sur Entrée pour continuer...");
    }
}

// Lancer le programme
menuPrincipal();