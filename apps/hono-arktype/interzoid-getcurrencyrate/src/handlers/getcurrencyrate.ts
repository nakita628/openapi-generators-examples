import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getcurrencyrateHandler = new Hono().get(
  '/getcurrencyrate',
  sValidator('query', type({ license: 'string', symbol: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
