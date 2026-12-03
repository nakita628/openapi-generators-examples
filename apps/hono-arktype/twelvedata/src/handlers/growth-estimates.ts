import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const growthEstimatesHandler = new Hono().get(
  '/growth_estimates',
  sValidator(
    'query',
    type({
      'symbol?': 'string',
      'figi?': 'string',
      'isin?': 'string',
      'cusip?': 'string',
      'country?': 'string',
      'exchange?': 'string',
      'mic_code?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
