import { Hono } from 'hono'
import {
  getAuthkeyHandler,
  putAuthkeyHandler,
  postAuthkeyHandler,
  patchAuthkeyHandler,
} from '../routes'

export const authkeyHandler = new Hono()
  .get(
    '/authkey',
    getAuthkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/authkey',
    putAuthkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/authkey',
    postAuthkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/authkey',
    patchAuthkeyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
