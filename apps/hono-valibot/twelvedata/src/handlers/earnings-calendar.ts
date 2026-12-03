import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormatEnumSchema } from '../components'

export const earningsCalendarHandler = new Hono().get(
  '/earnings_calendar',
  sValidator(
    'query',
    v.object({
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.string(), ';'),
      start_date: v.optional(v.string()),
      end_date: v.optional(v.string()),
      dp: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '2',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
