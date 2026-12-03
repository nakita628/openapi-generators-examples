import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AuthAuthenticatePayloadSchema, AuthOauthPayloadSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth', sValidator('json', AuthAuthenticatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/oauth/validate', sValidator('json', AuthOauthPayloadSchema), (c) => { throw new Error('Not implemented') })
