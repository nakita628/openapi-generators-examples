import { Hono } from 'hono'
import { postAuthRefreshHandler, postAuthTokenHandler } from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth/refresh',
    postAuthRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/token',
    postAuthTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
