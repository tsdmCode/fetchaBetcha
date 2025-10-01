const input = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const pName = document.getElementById("pokemon-name");
const pId = document.getElementById("pokemon-id");
const pWeight = document.getElementById("weight");
const pHeight = document.getElementById("height");
const pTypes = document.getElementById("types");
const hp = document.getElementById("hp");
const atk = document.getElementById("attack");
const def = document.getElementById("defense");
const spAtk = document.getElementById("special-attack");
const spDef = document.getElementById("special-defense");
const speed = document.getElementById("speed"); 
const image = document.getElementById("image");

const grabPokemon = async () => {
  try {
    const lookUp = input.value
    .replace(" ", "-")
    .replace(".", "")
    .replace("♀", "-f")
    .replace("♂", "-m")
    .toLowerCase();

    const res = await fetch(`https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/${lookUp}`)
    console.log(res)
    const data = await res.json();

    console.log(data);

    const {id, name, height, weight, types, stats} = data;

    pName.textContent = `${name
    .replace("-", " ")
    .replace("-f", "♀")
    .replace("-m", "♂")
    .toUpperCase()}`;
    
    pId.textContent = `${id}`;
    pHeight.textContent = `Height: ${height / 10}m`
    pWeight.textContent = `Weight: ${weight / 10}kg`
    pTypes.innerHTML = types.map(obj => `<span>${obj.type.name.toUpperCase()}</span>`).join("/");
    hp.textContent = `HP: ${stats[0].base_stat}`;
    atk.textContent = `ATK: ${stats[1].base_stat}`;
    def.textContent = `DEF: ${stats[2].base_stat}`;
    spAtk.textContent = `SpAtk: ${stats[3].base_stat}`;
    spDef.textContent = `SpDef: ${stats[4].base_stat}`;
    speed.textContent = `SPD: ${stats[5].base_stat}`;
    image.innerHTML = `<img id="sprite" src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png"></img>`
  
} catch(err) {
    alert("Pokémon not found")
  }

}

searchBtn.addEventListener("click", grabPokemon);