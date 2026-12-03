import { Hono } from 'hono'
import { getOauthAuthorizeHandler, postOauthRevokeHandler, postOauthTokenHandler } from '../routes'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    getOauthAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/revoke',
    postOauthRevokeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/token',
    postOauthTokenHandler(async (c) => { throw new Error('Not implemented') }),
  )
