import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const earningsEstimateHandler = new Hono().get(
  '/earnings_estimate',
  sValidator(
    'query',
    v.partial(
      v.object({
        symbol: v.string(),
        figi: v.string(),
        isin: v.string(),
        cusip: v.string(),
        country: v.string(),
        exchange: v.string(),
        mic_code: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
