import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { FormatEnumSchema } from '../components'

export const apiUsageHandler = new Hono().get(
  '/api_usage',
  sValidator(
    'query',
    v.object({
      format: v.optional(FormatEnumSchema),
      delimiter: v.optional(v.string(), ';'),
      timezone: v.optional(v.string(), 'UTC'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
