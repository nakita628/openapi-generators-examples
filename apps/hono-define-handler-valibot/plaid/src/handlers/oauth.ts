import { Hono } from 'hono'
import {
  postOauthTokenHandler,
  postOauthIntrospectHandler,
  postOauthRevokeHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/token',
    postOauthTokenHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/introspect',
    postOauthIntrospectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/revoke',
    postOauthRevokeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
