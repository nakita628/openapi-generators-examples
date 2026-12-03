import { Hono } from 'hono'
import {
  getKeysHandler,
  postKeysHandler,
  getKeysKeyIdHandler,
  deleteKeysKeyIdHandler,
} from '../routes'

export const keysHandler = new Hono()
  .get(
    '/keys',
    getKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/keys',
    postKeysHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/keys/:keyId',
    getKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/keys/:keyId',
    deleteKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
