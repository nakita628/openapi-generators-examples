import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const validateBasicHandler = new Hono().get(
  '/validate-basic',
  sValidator('query', type({ iban: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
