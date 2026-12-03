import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AuthenticatePayloadSchema, RefreshTokenPayloadSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/api-key', tbValidator('json', AuthenticatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/refresh', tbValidator('json', RefreshTokenPayloadSchema), (c) => { throw new Error('Not implemented') })
