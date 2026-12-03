import { Hono } from 'hono'
import {
  postOauth202609TokenHandler,
  postOauth202609TokenIntrospectHandler,
  postOauth202609TokenRevokeHandler,
} from '../routes'

export const oauthHandler = new Hono()
  .post(
    '/oauth/2026-09/token',
    postOauth202609TokenHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/2026-09/token/introspect',
    postOauth202609TokenIntrospectHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/oauth/2026-09/token/revoke',
    postOauth202609TokenRevokeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
