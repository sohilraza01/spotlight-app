import * as SecureStore from 'expo-secure-store';
import type { TokenCache } from '@clerk/clerk-expo';

/**
 * Secure token caching for Clerk using Expo SecureStore
 */
export const tokenCache: TokenCache = {
  async getToken(key: string) {
    try {
      const token = await SecureStore.getItemAsync(key);
      return token ?? null;
    } catch (err) {
      console.error('[TokenCache] Error getting token:', err);
      return null;
    }
  },

  async saveToken(key: string, value: string) {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (err) {
      console.error('[TokenCache] Error saving token:', err);
    }
  },
};
