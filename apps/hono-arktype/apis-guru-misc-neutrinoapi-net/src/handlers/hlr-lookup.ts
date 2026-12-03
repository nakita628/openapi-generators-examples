import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const hlrLookupHandler = new Hono().get(
  '/hlr-lookup',
  sValidator('query', type({ number: 'string', 'country-code?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
