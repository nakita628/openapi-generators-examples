import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const phoneValidateHandler = new Hono().get(
  '/phone-validate',
  sValidator('query', type({ number: 'string', 'country-code?': 'string', 'ip?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
