import { Hono } from 'hono'
import {
  getKeysHandler,
  postKeysHandler,
  getKeysIdHandler,
  putKeysIdHandler,
  deleteKeysIdHandler,
} from '../routes'

export const keysHandler = new Hono()
  .get(
    '/keys',
    getKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/keys',
    postKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:id',
    getKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/keys/:id',
    putKeysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/keys/:id',
    deleteKeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
