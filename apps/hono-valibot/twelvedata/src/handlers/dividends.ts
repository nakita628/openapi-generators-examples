import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { RangeEnumSchema } from '../components'

export const dividendsHandler = new Hono().get(
  '/dividends',
  sValidator(
    'query',
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      range: v.optional(RangeEnumSchema),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      adjust: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
