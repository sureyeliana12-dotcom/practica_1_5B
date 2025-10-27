let pantalla = document.querySelector('.form-control');
let botones = document.querySelectorAll('button');

//funcion para limpiar pantalla

function limpiar(){
pantalla.value = '';
}

//funcion para escribir

function escribir(texto) {
    if(pantalla.value===''||pantalla.value.startwich("pedido: ")){
        pantalla.value=texto;
    }else{
    pantalla.value += "+" + texto ;
}
}



//Recorrer todos los botones

botones.forEach(boton => {
    boton.addEventListener('click', () => {
      let texto = boton.textContent;
    if (texto === 'Limpiar'){
       limpiar();
    }else if (texto === '='){
       calcular();
    }else{
       escribir(texto);
    }
    });
});