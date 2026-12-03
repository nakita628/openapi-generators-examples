import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AuthAuthenticatePayloadSchema, AuthOauthPayloadSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth', tbValidator('json', AuthAuthenticatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/logout', (c) => { throw new Error('Not implemented') })
  .post('/auth/oauth/validate', tbValidator('json', AuthOauthPayloadSchema), (c) => { throw new Error('Not implemented') })
