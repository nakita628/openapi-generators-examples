import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  OAuthTokenRequestSchema,
  OAuthIntrospectRequestSchema,
  OAuthRevokeRequestSchema,
} from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/token', tbValidator('json', OAuthTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/introspect', tbValidator('json', OAuthIntrospectRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/revoke', tbValidator('json', OAuthRevokeRequestSchema), (c) => { throw new Error('Not implemented') })
