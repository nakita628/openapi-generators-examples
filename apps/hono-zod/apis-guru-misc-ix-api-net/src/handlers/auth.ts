import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AuthTokenRequestSchema, RefreshTokenRequestSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/refresh', sValidator('json', RefreshTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/token', sValidator('json', AuthTokenRequestSchema), (c) => { throw new Error('Not implemented') })
