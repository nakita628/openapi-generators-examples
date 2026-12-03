import { Hono } from 'hono'
import { postAuthHandler, postAuthLogoutHandler, postAuthOauthValidateHandler } from '../routes'

export const authHandler = new Hono()
  .post(
    '/auth',
    postAuthHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/logout',
    postAuthLogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/auth/oauth/validate',
    postAuthOauthValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
