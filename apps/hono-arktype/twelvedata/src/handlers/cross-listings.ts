import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const crossListingsHandler = new Hono().get(
  '/cross_listings',
  sValidator(
    'query',
    type({ symbol: 'string', 'exchange?': 'string', 'mic_code?': 'string', 'country?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
