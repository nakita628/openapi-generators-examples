import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AuthenticatePayloadSchema, RefreshTokenPayloadSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/api-key', sValidator('json', AuthenticatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/refresh', sValidator('json', RefreshTokenPayloadSchema), (c) => { throw new Error('Not implemented') })
