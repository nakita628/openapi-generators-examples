import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EndpointEnumSchema } from '../components'

export const lastChangeHandler = new Hono().get(
  '/last_change/:endpoint',
  sValidator('param', v.object({ endpoint: EndpointEnumSchema })),
  sValidator(
    'query',
    v.object({
      start_date: v.optional(v.string()),
      symbol: v.optional(v.string()),
      exchange: v.optional(v.string()),
      mic_code: v.optional(v.string()),
      country: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '1',
      ),
      outputsize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '30',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
