import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AuthGetRequestSchema, AuthVerifyRequestSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/get', sValidator('json', AuthGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/verify', sValidator('json', AuthVerifyRequestSchema), (c) => { throw new Error('Not implemented') })
