import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  sValidator('query', type({ 'order?': 'string', 'ascending?': 'string' })),
  sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
