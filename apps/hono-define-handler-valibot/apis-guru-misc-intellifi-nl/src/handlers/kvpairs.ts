import { Hono } from 'hono'
import {
  getKvpairsHandler,
  postKvpairsHandler,
  getKvpairsIdHandler,
  putKvpairsIdHandler,
  deleteKvpairsIdHandler,
} from '../routes'

export const kvpairsHandler = new Hono()
  .get(
    '/kvpairs',
    getKvpairsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kvpairs',
    postKvpairsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kvpairs/:id',
    getKvpairsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kvpairs/:id',
    putKvpairsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kvpairs/:id',
    deleteKvpairsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
