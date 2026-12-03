import { Hono } from 'hono'
import {
  getConfigHandler,
  getConfigVersionHandler,
  getConfigStorageHandler,
  getConfigGarbageCollectionHandler,
} from '../routes'

export const configHandler = new Hono()
  .get(
    '/config',
    getConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/version',
    getConfigVersionHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/storage',
    getConfigStorageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/garbage-collection',
    getConfigGarbageCollectionHandler(async (c) => { throw new Error('Not implemented') }),
  )
