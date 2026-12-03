import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { OAuthTokenGenerateRequestSchema, OAuthTokenRefreshRequestSchema } from '../components'

export const oauthHandler = new Hono()
  .post('/oauth/token', sValidator('json', OAuthTokenGenerateRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/oauth/token?refresh', sValidator('json', OAuthTokenRefreshRequestSchema), (c) => { throw new Error('Not implemented') })
