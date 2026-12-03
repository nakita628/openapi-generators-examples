import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const taxInfoHandler = new Hono().get(
  '/tax_info',
  sValidator(
    'query',
    v.partial(
      v.object({
        symbol: v.string(),
        isin: v.string(),
        figi: v.string(),
        cusip: v.string(),
        exchange: v.string(),
        mic_code: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
