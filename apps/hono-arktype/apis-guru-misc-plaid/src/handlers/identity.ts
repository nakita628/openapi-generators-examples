import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { IdentityGetRequestSchema, IdentityMatchRequestSchema } from '../components'

export const identityHandler = new Hono()
  .post('/identity/get', sValidator('json', IdentityGetRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/identity/match', sValidator('json', IdentityMatchRequestSchema), (c) => { throw new Error('Not implemented') })
