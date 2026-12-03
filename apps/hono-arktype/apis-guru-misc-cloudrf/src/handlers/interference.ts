import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const interferenceHandler = new Hono().get(
  '/interference',
  sValidator('query', type({ network: 'string', name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
