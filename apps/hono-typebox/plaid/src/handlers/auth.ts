import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AuthGetRequestSchema, AuthVerifyRequestSchema } from '../components'

export const authHandler = new Hono()
  .post('/auth/get', tbValidator('json', AuthGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/auth/verify', tbValidator('json', AuthVerifyRequestSchema), (c) => { throw new Error('Not implemented') })
