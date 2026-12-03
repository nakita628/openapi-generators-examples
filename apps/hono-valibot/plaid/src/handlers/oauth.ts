import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  OAuthTokenRequestSchema,
  OAuthIntrospectRequestSchema,
  OAuthRevokeRequestSchema,
} from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/token', sValidator('json', OAuthTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/introspect', sValidator('json', OAuthIntrospectRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/revoke', sValidator('json', OAuthRevokeRequestSchema), (c) => { throw new Error('Not implemented') })
