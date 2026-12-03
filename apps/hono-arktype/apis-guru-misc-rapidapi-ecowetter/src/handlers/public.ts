import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const publicHandler = new Hono().get(
  '/public/history',
  sValidator('query', type({ 'q?': 'string', 'from?': 'string', 'to?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
