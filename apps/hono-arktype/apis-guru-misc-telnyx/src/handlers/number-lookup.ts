import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const numberLookupHandler = new Hono().get(
  '/number_lookup/:phone_number',
  sValidator('param', type({ phone_number: 'string' })),
  sValidator('query', type({ 'type?': "'carrier' | 'caller-name'" })),
  (c) => { throw new Error('Not implemented') },
)
