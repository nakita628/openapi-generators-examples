import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const shuttlePathEntriesHandler = new Hono().get(
  '/shuttle_path_entries',
  sValidator(
    'query',
    v.object({
      job_id: v.string(),
      side: v.picklist(['source', 'target']),
      path: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      path_id: v.optional(v.string()),
      account_email: v.optional(v.string()),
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
  sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
  (c) => { throw new Error('Not implemented') },
)
