import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  CreateDataEventRequestSchema,
  CreateDataEventSummariesRequestSchema,
  IntercomVersionSchema,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    sValidator(
      'query',
      z.object({
        filter: z.union([
          z.strictObject({ user_id: z.string() }),
          z.strictObject({ intercom_user_id: z.string() }),
          z.strictObject({ email: z.string() }),
          z.strictObject({ anonymous_id: z.string() }),
        ]),
        type: z.enum(['user', 'lead']),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        since: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        before: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        summary: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateDataEventRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/summaries',
    sValidator('header', z.object({ 'intercom-version': IntercomVersionSchema.exactOptional() })),
    sValidator('json', CreateDataEventSummariesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
