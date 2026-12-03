import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  NotificationSettingTrafficSourceSchema,
  NotificationSettingCreateSchema,
  NotificationSettingUpdateSchema,
} from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings',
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
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
        order_by: v.optional(v.string(), 'id[DESC]'),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        traffic_source: v.optional(NotificationSettingTrafficSourceSchema),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification-settings', sValidator('json', NotificationSettingCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notification-settings/:notification_setting_id',
    sValidator('param', v.object({ notification_setting_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification-settings/:notification_setting_id',
    sValidator('param', v.object({ notification_setting_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/:notification_setting_id',
    sValidator('param', v.object({ notification_setting_id: v.string() })),
    sValidator('json', NotificationSettingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
