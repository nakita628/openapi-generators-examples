import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotificationStatusQueryEnumSchema } from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
        notification_setting_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        search: z.string().max(100).exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(NotificationStatusQueryEnumSchema),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        to: z.string().exactOptional(),
        from: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:notification_id',
    sValidator('param', z.object({ notification_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:notification_id/logs',
    sValidator('param', z.object({ notification_id: z.string() })),
    sValidator(
      'query',
      z.object({
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/:notification_id/replay',
    sValidator('param', z.object({ notification_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
