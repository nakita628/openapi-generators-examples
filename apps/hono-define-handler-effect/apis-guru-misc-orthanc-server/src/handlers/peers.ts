import { Hono } from 'hono'
import {
  getPeersHandler,
  getPeersIdHandler,
  putPeersIdHandler,
  deletePeersIdHandler,
  getPeersIdConfigurationHandler,
  postPeersIdStoreHandler,
  postPeersIdStoreStraightHandler,
  getPeersIdSystemHandler,
} from '../routes'

export const peersHandler = new Hono()
  .get(
    '/peers',
    getPeersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/peers/:id',
    getPeersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/peers/:id',
    putPeersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/peers/:id',
    deletePeersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/peers/:id/configuration',
    getPeersIdConfigurationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/peers/:id/store',
    postPeersIdStoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/peers/:id/store-straight',
    postPeersIdStoreStraightHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/peers/:id/system',
    getPeersIdSystemHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
