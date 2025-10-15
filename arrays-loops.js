for (let i = 11; i <= 20; i++) {
    console.log(i);
}

for (let i = 20; i >= 11; i--) {
    console.log(i);
}





let draugi = ["Jānis", "Antra", "Mārtiņš", "Līga", "Pēteris"];


console.log(draugi[0]); 
console.log(draugi[2]); 


let drauguSkaits = draugi.length;

for (let i = 0; i < drauguSkaits; i++) {
    console.log((i + 1) + ". " + draugi[i]);
}