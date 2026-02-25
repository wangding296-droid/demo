import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions, StatusBar, Animated } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function App() {
  const [cultivation, setCultivation] = useState(10000000000);
  const [years, setYears] = useState(44485);
  const [level, setLevel] = useState('准帝仙1阶');
  const [isCultivating, setIsCultivating] = useState(true);
  const [efficiency, setEfficiency] = useState(2000000);
  
  const glowAnimation = useRef(new Animated.Value(0)).current;
  const scaleAnimation = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loopGlow = () => {
      Animated.sequence([
        Animated.timing(glowAnimation, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(glowAnimation, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ]).start(() => loopGlow());
    };
    loopGlow();
  }, []);

  useEffect(() => {
    const loopScale = () => {
      Animated.sequence([
        Animated.timing(scaleAnimation, { toValue: 1.02, duration: 2000, useNativeDriver: true }),
        Animated.timing(scaleAnimation, { toValue: 1, duration: 2000, useNativeDriver: true }),
      ]).start(() => loopScale());
    };
    if (isCultivating) loopScale();
  }, [isCultivating]);

  useEffect(() => {
    if (!isCultivating) return;
    const interval = setInterval(() => {
      setCultivation(prev => prev + efficiency);
      setYears(prev => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, [isCultivating, efficiency]);

  const handleBreakthrough = () => {
    setIsCultivating(false);
    setEfficiency(prev => prev * 2);
    setLevel(prev => prev.replace(/\d+/, num => parseInt(num) + 1));
    setTimeout(() => setIsCultivating(true), 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      
      <View style={styles.topBar}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}><Text style={styles.avatarText}>道</Text></View>
          <View>
            <Text style={styles.username}>太一殿 · 瑶光道主</Text>
            <Text style={styles.userLevel}>{level}</Text>
          </View>
        </View>
      </View>

      <View style={styles.resourceBar}>
        <View style={styles.resourceItem}><Text style={styles.resourceIcon}>💎</Text><Text style={styles.resourceValue}>1,954,727</Text></View>
        <View style={styles.resourceItem}><Text style={styles.resourceIcon}>⭐</Text><Text style={styles.resourceValue}>30,110</Text></View>
        <View style={styles.resourceItem}><Text style={styles.resourceIcon}>⏳</Text><Text style={styles.resourceValue}>{years.toLocaleString()}年</Text></View>
      </View>

      <View style={styles.mainArea}>
        <Animated.View style={[styles.glowRing, { opacity: glowAnimation }]} />
        <Animated.View style={[styles.cultivatorContainer, { transform: [{ scale: scaleAnimation }] }]}>
          <Image source={require('./assets/icon.png')} style={styles.cultivatorImage} resizeMode="contain" />
        </Animated.View>
        <View style={styles.levelBadge}><Text style={styles.levelBadgeText}>{level}</Text></View>
        <View style={styles.totalCultivationBox}>
          <Text style={styles.totalCultivationLabel}>总修为</Text>
          <Text style={styles.totalCultivationValue}>{(cultivation/100000000).toFixed(2)}亿</Text>
        </View>
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{isCultivating ? '🔥 永无休止的自动修炼！' : '⏸ 修炼暂停'}</Text>
        </View>
      </View>

      <View style={styles.bottomArea}>
        <TouchableOpacity style={styles.mainButton} onPress={handleBreakthrough}>
          <Text style={styles.mainButtonText}>⚔️ 渡劫突破</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e' },
  topBar: { flexDirection: 'row', padding: 15, backgroundColor: 'rgba(26, 26, 46, 0.95)', borderBottomWidth: 1, borderBottomColor: 'rgba(255, 215, 0, 0.1)' },
  userInfo: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#FFD700', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { fontSize: 20, fontWeight: 'bold', color: '#1a1a2e' },
  username: { fontSize: 14, color: '#FFD700', fontWeight: '600' },
  userLevel: { fontSize: 12, color: '#aaa', marginTop: 2 },
  resourceBar: { flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 12, backgroundColor: 'rgba(26, 26, 46, 0.8)', borderBottomWidth: 1, borderBottomColor: 'rgba(255, 215, 0, 0.1)' },
  resourceItem: { flexDirection: 'row', alignItems: 'center' },
  resourceIcon: { fontSize: 16, marginRight: 6 },
  resourceValue: { fontSize: 13, color: '#FFD700', fontWeight: '600' },
  mainArea: { flex: 1, justifyContent: 'center', alignItems: 'center', position: 'relative', paddingVertical: 20 },
  glowRing: { position: 'absolute', width: 280, height: 280, borderRadius: 140, backgroundColor: 'rgba(255, 215, 0, 0.15)' },
  cultivatorContainer: { width: 240, height: 320, justifyContent: 'center', alignItems: 'center' },
  cultivatorImage: { width: '100%', height: '100%' },
  levelBadge: { marginTop: 15, paddingHorizontal: 20, paddingVertical: 8, backgroundColor: 'rgba(255, 215, 0, 0.2)', borderRadius: 20, borderWidth: 1, borderColor: '#FFD700' },
  levelBadgeText: { color: '#FFD700', fontSize: 16, fontWeight: 'bold' },
  totalCultivationBox: { marginTop: 20, paddingHorizontal: 30, paddingVertical: 12, backgroundColor: 'rgba(0, 0, 0, 0.5)', borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255, 215, 0, 0.3)' },
  totalCultivationLabel: { color: '#888', fontSize: 11, textAlign: 'center', marginBottom: 4 },
  totalCultivationValue: { color: '#FFD700', fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  statusBox: { marginTop: 12 },
  statusText: { color: '#4CAF50', fontSize: 14, fontWeight: '600' },
  bottomArea: { backgroundColor: 'rgba(26, 26, 46, 0.95)', borderTopWidth: 1, borderTopColor: 'rgba(255, 215, 0, 0.1)', padding: 15 },
  mainButton: { backgroundColor: '#FFD700', paddingVertical: 14, borderRadius: 10, alignItems: 'center' },
  mainButtonText: { color: '#1a1a2e', fontSize: 16, fontWeight: 'bold' }
});