import { Hono } from 'hono'
import {
  getAuthApiKeyHandler,
  postAuthApiKeyHandler,
  deleteAuthApiKeyKeyHandler,
  postAuthTokenHandler,
  deleteAuthTokenHandler,
} from '../routes'

export const authHandler = new Hono()
  .get(
    '/auth/apiKey',
    getAuthApiKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/apiKey',
    postAuthApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/apiKey/:key',
    deleteAuthApiKeyKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/token',
    postAuthTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/auth/token',
    deleteAuthTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
