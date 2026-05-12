let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let firstNumber="";
let operator="";
let secondNumber="";


buttons.forEach( function (btn) {

   btn.addEventListener('click',function(){
    let value = btn.innerText;
    //  console.log("button clicked",value);

    if(value == "c"){
        display.value="";
        firstNumber="";
        operator="";
        secondNumber="";
         console.log("clear value",display.value);

    }else if (value == "+" || value == "-" || value == "*" || value == "/"){
        operator=value;
        firstNumber=display.value;
        display.value="";

        //  console.log("first number saved", firstNumber);
        //  console.log("op selected",operator);
    }

    else if(value == "="){
   
        secondNumber = display.value;

        let result;
        if(operator == "+"){
        result= Number(firstNumber) + Number(secondNumber);
        }

    

        else if(operator == "-"){
        result= Number(firstNumber) - Number(secondNumber);
        }


        else if (operator == "*"){
        result= Number(firstNumber) * Number(secondNumber);
        }


        else{
        result= Number(firstNumber) / Number(secondNumber);
        }


       

          display.value=result;

    }

    else{


        display.value=display.value+value;
    }

   }); 
      
});