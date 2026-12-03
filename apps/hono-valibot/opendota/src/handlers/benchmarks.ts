import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const benchmarksHandler = new Hono().get(
  '/benchmarks',
  sValidator(
    'query',
    v.object({
      hero_id: v.string(),
      bracket: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      role: v.optional(v.picklist(['core', 'support'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
