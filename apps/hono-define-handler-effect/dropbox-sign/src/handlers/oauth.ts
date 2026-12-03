import { Hono } from 'hono'
import { postOauthTokenHandler, postOauthTokenRefreshHandler } from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/token',
    postOauthTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/token?refresh',
    postOauthTokenRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
