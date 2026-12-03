import { Hono } from 'hono'
import {
  getKeysKeyHandler,
  getKeysKeyConfigsHandler,
  postKeysKeyConfigsHandler,
  getKeysKeyConfigsConfigHandler,
  postKeysKeyConfigsConfigHandler,
  deleteKeysKeyConfigsConfigHandler,
  getKeysKeyDetailsHandler,
  getKeysKeyLicenseesHandler,
  postKeysKeyLicenseesHandler,
  getKeysKeyLicenseesLicenseeHandler,
  putKeysKeyLicenseesLicenseeHandler,
  deleteKeysKeyLicenseesLicenseeHandler,
  getKeysKeyLookupsHandler,
  getKeysKeyUsageHandler,
} from '../routes'

export const keysHandler = new Hono()
  .get(
    '/keys/:key',
    getKeysKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:key/configs',
    getKeysKeyConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/keys/:key/configs',
    postKeysKeyConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:key/configs/:config',
    getKeysKeyConfigsConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/keys/:key/configs/:config',
    postKeysKeyConfigsConfigHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/keys/:key/configs/:config',
    deleteKeysKeyConfigsConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:key/details',
    getKeysKeyDetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:key/licensees',
    getKeysKeyLicenseesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/keys/:key/licensees',
    postKeysKeyLicenseesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:key/licensees/:licensee',
    getKeysKeyLicenseesLicenseeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/keys/:key/licensees/:licensee',
    putKeysKeyLicenseesLicenseeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/keys/:key/licensees/:licensee',
    deleteKeysKeyLicenseesLicenseeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:key/lookups',
    getKeysKeyLookupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:key/usage',
    getKeysKeyUsageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
