import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NotificationStatusQueryEnumSchema } from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        notification_setting_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(NotificationStatusQueryEnumSchema),
          ),
        ),
        filter: v.optional(v.string()),
        to: v.optional(v.string()),
        from: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:notification_id',
    sValidator('param', v.object({ notification_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:notification_id/logs',
    sValidator('param', v.object({ notification_id: v.string() })),
    sValidator(
      'query',
      v.object({
        after: v.optional(v.string()),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/:notification_id/replay',
    sValidator('param', v.object({ notification_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
