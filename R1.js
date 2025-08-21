const personagem1 = {
        nome: "Steve Rogers",
        codinome: "Capitão América",
        armaPrincipal: "Escudo americano",
        armaSecundaria: "",
        velocidade: 85,
        força: 75,
        resistencia: 80,
        descricao: function () {
            return "Nome do personagem: " + this.nome + "\n"
                + "Codinome do personagem: " + this.codinome + "\n"
                + "Arma principal: " + this.armaPrincipal + "\n"
                + "Arma secundaria: " + this.armaSecundaria + "\n"
                + "Nível de força: " + this.força + "\n"
                + "Nível de velocidade: " + this.velocidade + "\n"
                + "Nível de resistência: " + this.resistencia;
        }
    }

    const personagem2 = {
        nome: "Tony Stark",
        codinome: "Homem de Ferro",
        armaPrincipal: "Armadura tecnológica",
        armaSecundaria: "Inteligência",
        velocidade: 70,
        força: 80,
        resistencia: 75,
        descricao: function () { return "Nome do personagem: " + this.nome + "\n" + "Codinome: " + this.codinome; }
    }
    
    const personagem3 = {
        nome: "Peter Parker",
        codinome: "Homem-Aranha",
        armaPrincipal: "Lançadores de teia",
        armaSecundaria: "Agilidade",
        velocidade: 90,
        força: 65,
        resistencia: 70,
        descricao: function () { return "Nome do personagem: " + this.nome + "\n" + "Codinome: " + this.codinome; }
    }
    const personagem4 = {
        nome: "Thor Odinson",
        codinome: "Thor",
        armaPrincipal: "Martelo Mjölnir",
        armaSecundaria: "Trovões",
        velocidade: 80,
        força: 95,
        resistencia: 90,
        descricao: function () { return "Nome do personagem: " + this.nome + "\n" + "Codinome: " + this.codinome; }
    }
    const personagem5 = {
        nome: "Natasha Romanoff",
        codinome: "Viúva Negra",
        armaPrincipal: "Artes marciais",
        armaSecundaria: "Armas de fogo",
        velocidade: 85,
        força: 60,
        resistencia: 65,
        descricao: function () { return "Nome do personagem: " + this.nome + "\n" + "Codinome: " + this.codinome; }
    }
    const personagem6 = {
        nome: "Bruce Banner",
        codinome: "Hulk",
        armaPrincipal: "Força bruta",
        armaSecundaria: "Resistência extrema",
        velocidade: 70,
        força: 100,
        resistencia: 95,
        descricao: function () { return "Nome do personagem: " + this.nome + "\n" + "Codinome: " + this.codinome; }
    }

    const personagem7 = {
        nome: "Stephen Strange",
        codinome: "Doutor Estranho",
        armaPrincipal: "Magia",
        armaSecundaria: "Olho de Agamotto",
        velocidade: 65,
        força: 60,
        resistencia: 80,
        descricao: function () { return "Nome do personagem: " + this.nome + "\n" + "Codinome: " + this.codinome; }
    }

    const personagem8 = {
        nome: "Thanos",
        codinome: "Titã Louco",
        armaPrincipal: "Manopla do Infinito",
        armaSecundaria: "Inteligência",
        velocidade: 80,
        força: 100,
        resistencia: 95,
        descricao: function () { return "Nome do personagem: " + this.nome + "\n" + "Codinome: " + this.codinome; }
    }
    
    herois_marvel = [personagem1, personagem2, personagem3, personagem4, personagem5, personagem6, personagem7, personagem8];


console.log("LUTAS:");
console.log("-------------------");
    for (let i = 0; i < herois_marvel.length; i++) {
        for (let j = i + 1; j < herois_marvel.length; j++) {
            console.log(herois_marvel[i].nome + ' vs ' + herois_marvel[j].nome)
            if (herois_marvel[i].velocidade > herois_marvel[j].velocidade) {
                console.log('Maior velocidade: ' + herois_marvel[i].nome + '.');
            } else if(herois_marvel[i].velocidade = herois_marvel[j].velocidade) {
                console.log('Maior velocidade: EMPATE.');
            } else {
                console.log('Maior Velocidade: ' + herois_marvel[j].nome + '.');
            }
            if (herois_marvel[i].força > herois_marvel[j].força) {
                console.log('Maior força: ' + herois_marvel[i].nome + '.');
            } else if(herois_marvel[i].força = herois_marvel[j].força) {
                console.log('Maior força: EMPATE.');
            } else {
                console.log('Maior força: ' + herois_marvel[j].nome + '.');
            }
            if (herois_marvel[i].resistencia > herois_marvel[j].resistencia) {
                console.log('Maior resistência: ' + herois_marvel[i].nome + '.');
            } else if(herois_marvel[i].resistencia = herois_marvel[j].resistencia) {
                console.log('Maior resistência: EMPATE.');
            } else {
                console.log('Maior resistência: ' + herois_marvel[j].nome + '.');
            }
            console.log(' ')
        }
        // if (herois_marvel[i].velocidade > herois_marvel[i+1].velocidade) {
        //     console.log('Maior velocidade: '+herois_marvel[i]+'.');
        // }
        // else {
        //     console.log('Maior velocidade: '+herois_marvel[i+1]+'.');
        // }
    }