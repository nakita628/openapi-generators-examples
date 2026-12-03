import { Hono } from 'hono'
import {
  getConfigurationAccountEncryptionHandler,
  postConfigurationAccountEncryptionHandler,
  getConfigurationAccountStorageHandler,
  postConfigurationAccountStorageHandler,
} from '../routes'

export const configurationHandler = new Hono()
  .get(
    '/configuration/account/encryption',
    getConfigurationAccountEncryptionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/configuration/account/encryption',
    postConfigurationAccountEncryptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/configuration/account/storage',
    getConfigurationAccountStorageHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/configuration/account/storage',
    postConfigurationAccountStorageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
