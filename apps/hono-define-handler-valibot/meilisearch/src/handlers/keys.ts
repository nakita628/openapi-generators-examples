import { Hono } from 'hono'
import {
  getKeysHandler,
  postKeysHandler,
  getKeysUidOrKeyHandler,
  deleteKeysUidOrKeyHandler,
  patchKeysUidOrKeyHandler,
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
    '/keys/:uidOrKey',
    getKeysUidOrKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/keys/:uidOrKey',
    deleteKeysUidOrKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/keys/:uidOrKey',
    patchKeysUidOrKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
