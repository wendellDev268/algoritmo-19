let num1=0, num2=0, num3=0;
alert("digite três numeros e direi se a soma deles é divisivel por 5")
num1=parseInt(prompt("digite o primeiro numero"))
num1=parseInt(prompt("digite o segundo numero"))
num1=parseInt(prompt("digite o terceiro numero"))
function dividir(x, y, z){
let soma=num1+num2+num3/5
    if(soma % 5===0){
        document.getElementById("resultado").innerText="a soma dos numeros é divisivel por 5"
    }
    else if(soma % 5!=0){
        document.getElementById("resultado").innerText="a soma dos numeros não é divisivel por 5"
    }
    else{
        document.getElementById("resultado").innerText="erro. tente novamente"
    }
}
dividir(num1, num2, num3)