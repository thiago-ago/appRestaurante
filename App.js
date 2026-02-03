import React, {useState, useEffect, use} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

export default function App() {

  const [count, setCount] = useState(0);
  const [verificaStorage, setVerificaStorage] = useState(false);

  function contador(action) {
    if(action === 'add'){
      setCount(count + 1);
    } else if(action === 'remove' && count > 0){
      setCount(count - 1);
    }
  }

if(count >= 10 && verificaStorage === false){
  setVerificaStorage(true);
} else if(count < 10 && verificaStorage === true){
  setVerificaStorage(false);
}

useEffect(() => {
  async function getStorage(){
    const countStorage = await AsyncStorage.getItem('@count');
    if(countStorage !== null){
      setCount(Number(countStorage));
    }
  }
  getStorage();
}, []);

useEffect(() => {
  async function saveStorage(){
    await AsyncStorage.setItem('@count', String(count));
  }
  saveStorage();
}, [count]);



  return(
      <View style={styles.container}>
        <Text style={styles.H1}>Pessoas no restaurante:</Text>

      <View style={styles.areaCount}>
        <Text style={styles.textCount}>{count}</Text>
      </View>

      <View style={verificaStorage ? styles.areaAlert : styles.areaAlertHidden}>
        <Text style={styles.textAlert}>Limite de pessoas excedido!</Text>
      </View>

      <View style={styles.areaBtn}>
        <TouchableOpacity 
          style={[styles.button, verificaStorage && styles.buttonDisabled]} 
          onPress={() => !verificaStorage && contador('add')}
          activeOpacity={verificaStorage ? 1 : 0.7}
        >
          <Text style={styles.textBtn}>Adicionar</Text>
        </TouchableOpacity>

        <TouchableOpacity style ={styles.button} onPress={() => contador('remove')}>
          <Text style={styles.textBtn}>Remover</Text>
        </TouchableOpacity>
      </View>


      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f2ed'
  },
  H1: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 50
  },
  areaCount: {
    marginTop: 50,
    backgroundColor: '#000000',
    padding: 20,
    borderRadius: 25
  },
  textCount: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  areaAlert: {
    marginTop: 30,
    width: '60%',
    backgroundColor: '#e9e51f',
    borderColor: '#000',
    padding: 10,
    borderRadius: 5
  },
  areaAlertHidden: {
    display: 'none'
  },
  textAlert: {
    color: '#000',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold'
  },
  areaBtn: {
    flexDirection: 'row', 
    marginTop: 50, 
    width: '60%', 
    justifyContent: 'space-between',
    color: '#fff'
  },
  button: {
    backgroundColor: '#1247da',
    padding: 10,
    borderRadius: 5
  },
  buttonDisabled: {
    opacity: 0.5,
    backgroundColor: '#666'
  },
  textBtn: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18
  }
});
