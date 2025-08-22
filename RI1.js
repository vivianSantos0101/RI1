const personagem1 = {
    nome: "Doctor Steven Strange",
    codinome: "Doutor Estranho",
    armaPrincipal: "Olho de Agamotto",
    armaSecundaria: "Livro de Vishanti",
    velocidade: 85, 
    força: 50,     
    resistencia: 100, 
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.força + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem2 = {
    nome: "Bruce Banner",
    codinome: "Hulk",
    armaPrincipal: "punho do Hulk",
    armaSecundaria: "raiva do Hulk",
    velocidade: 10, 
    força: 100,      
    resistencia: 90, 
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.força + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem3 = {
    nome: "Peter Parker",
    codinome: "Homem-Aranha",
    armaPrincipal: "teia de aranha",
    armaSecundaria: "sentido aranha",
    velocidade: 100, 
    força: 50,      
    resistencia: 70, 
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.força + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem4 = {
    nome: "Peter Quill",
    codinome: "Senhor das Estrelas",
    armaPrincipal: "Pistola de Plasma",
    armaSecundaria: "Bomba de Foguete",
    velocidade: 72, 
    força: 70,      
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
};




const personagem5 = {
    nome: "Wanda Maximoff",
    codinome: "Feiticeira Escarlate",
    armaPrincipal: "Poderes Mágicos",
    armaSecundaria: "Telecinese",
    velocidade: 40, 
    força: 50,      
    resistencia: 100, 
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.força + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem6= {
    nome: "Marc Spector",
    codinome: "Cavaleiro da Lua",
    armaPrincipal: "Bastão de Combate",
    armaSecundaria: "Lâminas de Lua",
    velocidade: 75, 
    força: 89,      
    resistencia: 93, 
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.força + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem7 = {
    nome: "Bucky Barnes",
    codinome: "Soldado Invernal",
    armaPrincipal: "Braço Bionic",
    armaSecundaria: "Arma de Fogo",
    velocidade: 71, 
    força: 80,      
    resistencia: 95, 
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.força + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};

const personagem8 = {
    nome: "Thanos",
    codinome: "Titã Louco",
    armaPrincipal: "Manopla do Infinito",
    armaSecundaria: " Gema do Infinito",
    velocidade: 10, 
    força: 100,      
    resistencia: 98, 
    descricao: function () {
        return "Nome do personagem: " + this.nome + "\n"
            + "Codinome do personagem: " + this.codinome + "\n"
            + "Arma principal: " + this.armaPrincipal + "\n"
            + "Arma secundaria: " + this.armaSecundaria + "\n"
            + "Nível de força: " + this.força + "\n"
            + "Nível de velocidade: " + this.velocidade + "\n"
            + "Nível de resistência: " + this.resistencia;
    }
};


herois= [personagem1,
personagem2, personagem3,
personagem4, personagem5, personagem6, personagem7, personagem8];


function comparar(personagem1, personagem2, atributo) {
    if (personagem1[atributo] > personagem2[atributo]) {
        console.log(`Maior ${atributo}: ${personagem1.nome}.`);
        return personagem1; 
    } else if (personagem1[atributo] === personagem2[atributo]) {
        console.log(`Maior ${atributo}: draw.`);
        return null; 
    } else {
        console.log(`Maior ${atributo}: ${personagem2.nome}.`);
        return personagem2; 
    }
}

console.log("Super Trunfo Marvel:");
console.log("\n");

for (let i = 0; i < herois.length; i++) {
    for (let j = i + 1; j < herois.length; j++) {
        console.log(herois[i].nome + ' vs ' + herois[j].nome);

        let pontos1 = 0;
        let pontos2 = 0;

        let atributos = ["velocidade", "força", "resistencia"];

        for (let atributo of atributos) {
            let vencedor = comparar(herois[i], herois[j], atributo);
            if (vencedor === herois[i]) pontos1++;
            else if (vencedor === herois[j]) pontos2++;
        }

       
        if (pontos1 > pontos2) {
            console.log(`Vencedor do duelo: ${herois[i].nome}`);
        } else if (pontos2 > pontos1) {
            console.log(`Vencedor do duelo: ${herois[j].nome}`);
        } else {
            console.log("Duelo empatado!");
        }

        console.log(' ');
    }
}
