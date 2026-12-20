
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  StatusBar,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.logo}>VYBE.</Text>
        <Text style={styles.subtitle}>
          Music sounds better together.
        </Text>

        <TextInput
          style={styles.search}
          placeholder="Search songs, artists..."
          placeholderTextColor="#888"
        />

        <Text style={styles.heading}>Your space</Text>

        <View style={styles.room}>
          <Text style={styles.roomTitle}>🎧 Listening rooms</Text>
          <Text style={styles.roomText}>
            Join friends and listen together.
          </Text>
          <Text style={styles.roomButton}>Explore rooms →</Text>
        </View>

        <Text style={styles.heading}>Recently played</Text>

        <View style={styles.song}>
          <Text style={styles.songIcon}>🎵</Text>
          <View>
            <Text style={styles.songTitle}>Your music starts here</Text>
            <Text style={styles.songArtist}>Discover something new</Text>
          </View>
        </View>

        <Text style={styles.heading}>Made for you</Text>
        <View style={styles.playlist}>
          <Text style={styles.playlistIcon}>💜</Text>
          <Text style={styles.songTitle}>Your favourites</Text>
          <Text style={styles.songArtist}>
            Your personal collection
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101018',
    paddingTop: 55,
    paddingHorizontal: 22,
  },
  logo: {
    color: '#B69CFF',
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: 3,
  },
  subtitle: {
    color: '#AAA7B8',
    marginTop: 5,
    fontSize: 14,
  },
  search: {
    backgroundColor: '#22212D',
    color: 'white',
    padding: 16,
    borderRadius: 14,
    marginTop: 28,
    fontSize: 15,
  },
  heading: {
    color: 'white',
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15,
  },
  room: {
    backgroundColor: '#29223C',
    padding: 22,
    borderRadius: 20,
  },
  roomTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  roomText: {
    color: '#C6BDD9',
    marginTop: 9,
  },
  roomButton: {
    color: '#C3A8FF',
    fontWeight: 'bold',
    marginTop: 20,
  },
  song: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1D1C27',
    padding: 15,
    borderRadius: 15,
  },
  songIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  songTitle: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold',
  },
  songArtist: {
    color: '#9995A8',
    marginTop: 5,
    fontSize: 13,
  },
  playlist: {
    backgroundColor: '#1D1C27',
    padding: 20,
    borderRadius: 16,
    marginBottom: 30,
  },
  playlistIcon: {
    fontSize: 28,
    marginBottom: 12,
  },
});
