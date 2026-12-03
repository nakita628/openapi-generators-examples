import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    z.object({
      resource: z.string(),
      sync: z.string().exactOptional(),
      opt_pretty: z.stringbool().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'action',
              'change',
              'change.action',
              'change.added_value',
              'change.field',
              'change.new_value',
              'change.removed_value',
              'created_at',
              'parent',
              'parent.name',
              'resource',
              'resource.name',
              'type',
              'user',
              'user.name',
            ]),
          ),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
