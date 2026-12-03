import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RangeSplitsEnumSchema } from '../components'

export const splitsHandler = new Hono().get(
  '/splits',
  sValidator(
    'query',
    v.partial(
      v.object({
        symbol: v.string(),
        figi: v.string(),
        isin: v.string(),
        cusip: v.string(),
        exchange: v.string(),
        mic_code: v.string(),
        country: v.string(),
        range: RangeSplitsEnumSchema,
        start_date: v.string(),
        end_date: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
