import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const crossListingsHandler = new Hono().get(
  '/cross_listings',
  sValidator(
    'query',
    v.object({
      symbol: v.string(),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
