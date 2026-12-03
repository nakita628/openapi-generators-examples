import { Hono } from 'hono'
import { postAuthApiKeyHandler, postAuthRefreshHandler } from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/api-key',
    postAuthApiKeyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/refresh',
    postAuthRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
