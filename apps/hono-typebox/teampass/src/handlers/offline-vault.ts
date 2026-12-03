import { Hono } from 'hono'

export const offlineVaultHandler = new Hono().get('/offlineVault/policy', (c) => { throw new Error('Not implemented') })
