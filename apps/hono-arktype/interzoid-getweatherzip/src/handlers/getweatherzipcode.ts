import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getweatherzipcodeHandler = new Hono().get(
  '/getweatherzipcode',
  sValidator('query', type({ license: 'string', zip: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
