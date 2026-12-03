import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const enterpriseHubsHandler = new Hono().get(
  '/enterprise_hubs',
  sValidator(
    'query',
    v.object({
      query: v.optional(v.string()),
      sort: v.optional(v.string(), 'relevance'),
      direction: v.optional(v.picklist(['ASC', 'DESC'])),
      marker: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.maxValue(1000n),
        ),
      ),
    }),
  ),
  sValidator('header', v.object({ 'box-version': v.literal('2025.0') })),
  (c) => { throw new Error('Not implemented') },
)
