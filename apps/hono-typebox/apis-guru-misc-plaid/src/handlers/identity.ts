import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { IdentityGetRequestSchema, IdentityMatchRequestSchema } from '../components'

export const identityHandler = new Hono()
  .post('/identity/get', tbValidator('json', IdentityGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/identity/match', tbValidator('json', IdentityMatchRequestSchema), (c) => { throw new Error('Not implemented') })
