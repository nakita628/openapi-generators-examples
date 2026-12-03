import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const binLookupHandler = new Hono().get(
  '/bin-lookup',
  sValidator('query', type({ 'bin-number': 'string', 'customer-ip?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
