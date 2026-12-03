import { Hono } from 'hono'
import { getObjectStoragePushAccessHandler } from '../routes'

export const objectStorageHandler = new Hono().get(
  '/object-storage/push-access',
  getObjectStoragePushAccessHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
