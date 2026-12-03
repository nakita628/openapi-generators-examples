import { Hono } from 'hono'
import {
  postKeyHandler,
  deleteKeyHandler,
  getKeyPKHandler,
  putKeyPKHandler,
  postKeyPKHandler,
  deleteKeyPKHandler,
  headKeyPKHandler,
} from '../routes'

export const keyHandler = new Hono()
  .post(
    '/key',
    postKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/key',
    deleteKeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/key/:PK',
    getKeyPKHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/key/:PK',
    putKeyPKHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/key/:PK',
    postKeyPKHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/key/:PK',
    deleteKeyPKHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/key/:PK',
    headKeyPKHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
