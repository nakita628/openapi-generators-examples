import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IntervalEnumSchema } from '../components'

export const earliestTimestampHandler = new Hono().get(
  '/earliest_timestamp',
  sValidator(
    'query',
    v.object({
      symbol: v.optional(v.string()),
      figi: v.optional(v.string()),
      isin: v.optional(v.string()),
      cusip: v.optional(v.string()),
      interval: IntervalEnumSchema,
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      timezone: v.optional(v.string(), 'Exchange'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
