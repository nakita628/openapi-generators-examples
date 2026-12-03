import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const topJsonHandler = new Hono().get(
  '/top.json',
  sValidator('query', type({ 'period?': 'string' })),
  sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
