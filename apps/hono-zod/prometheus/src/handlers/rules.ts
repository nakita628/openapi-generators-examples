import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rulesHandler = new Hono().get(
  '/rules',
  sValidator(
    'query',
    z.object({
      type: z.string().exactOptional(),
      'rule_name[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'rule_group[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'file[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'match[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      exclude_alerts: z.string().exactOptional(),
      group_limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      group_next_token: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
