import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiTestHandler = new Hono().get(
  '/api.test',
  sValidator('query', type({ 'error?': 'string', 'foo?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
