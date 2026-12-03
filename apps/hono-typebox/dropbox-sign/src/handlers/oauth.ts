import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { OAuthTokenGenerateRequestSchema, OAuthTokenRefreshRequestSchema } from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/token', tbValidator('json', OAuthTokenGenerateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/token?refresh', tbValidator('json', OAuthTokenRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
