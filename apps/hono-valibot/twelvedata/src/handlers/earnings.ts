import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypeEnumSchema, FormatEnumSchema, PeriodEarningsEnumSchema } from '../components'

export const earningsHandler = new Hono().get(
  '/earnings',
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
      type: v.optional(TypeEnumSchema),
      period: v.optional(PeriodEarningsEnumSchema),
      outputsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '10',
      ),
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
