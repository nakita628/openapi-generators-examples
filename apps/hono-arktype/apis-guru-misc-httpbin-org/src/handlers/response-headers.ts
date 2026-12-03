import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const responseHeadersHandler = new Hono()
  .get('/response-headers', sValidator('query', type({ 'freeform?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/response-headers', sValidator('query', type({ 'freeform?': 'string' })), (c) => { throw new Error('Not implemented') })
