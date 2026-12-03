import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const itemTypesHandler = new Hono().get(
  '/item_types',
  sValidator(
    'query',
    v.object({
      group_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
        '0',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
