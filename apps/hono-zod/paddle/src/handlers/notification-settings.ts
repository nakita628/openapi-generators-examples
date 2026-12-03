import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        after: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(200),
          )
          .default(200)
          .exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        active: z.stringbool().exactOptional(),
        traffic_source: NotificationSettingTrafficSourceSchema.exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'skip-count': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification-settings', sValidator('json', NotificationSettingCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notification-settings/:notification_setting_id',
    sValidator('param', z.object({ notification_setting_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification-settings/:notification_setting_id',
    sValidator('param', z.object({ notification_setting_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/:notification_setting_id',
    sValidator('param', z.object({ notification_setting_id: z.string() })),
    sValidator('json', NotificationSettingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
