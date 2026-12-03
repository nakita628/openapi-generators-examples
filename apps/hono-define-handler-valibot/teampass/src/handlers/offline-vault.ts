import { Hono } from 'hono'
import { getOfflineVaultPolicyHandler } from '../routes'

export const offlineVaultHandler = new Hono().get(
  '/offlineVault/policy',
  getOfflineVaultPolicyHandler(async (c) => { throw new Error('Not implemented') }),
)
