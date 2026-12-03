import { Hono } from 'hono'
import {
  getOauthAuthorizeHandler,
  postOauthAuthorizeHandler,
  getOauthAuthorizeContextHandler,
  postOauthRegisterHandler,
  postOauthRevokeHandler,
  postOauthTokenHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .get(
    '/oauth/authorize',
    getOauthAuthorizeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/authorize',
    postOauthAuthorizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/oauth/authorize/context',
    getOauthAuthorizeContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/register',
    postOauthRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/revoke',
    postOauthRevokeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/token',
    postOauthTokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
