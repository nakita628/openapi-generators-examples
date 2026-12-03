import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AuthTokenRequestSchema, RefreshTokenRequestSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/refresh', tbValidator('json', RefreshTokenRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/token', tbValidator('json', AuthTokenRequestSchema), (c) => { throw new Error('Not implemented') })
