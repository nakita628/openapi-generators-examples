import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'after?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 200'),
        'order_by?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'traffic_source?': NotificationSettingTrafficSourceSchema,
      }),
    ),
    sValidator('header', type({ 'skip-count?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification-settings', sValidator('json', NotificationSettingCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notification-settings/:notification_setting_id',
    sValidator('param', type({ notification_setting_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification-settings/:notification_setting_id',
    sValidator('param', type({ notification_setting_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/:notification_setting_id',
    sValidator('param', type({ notification_setting_id: 'string' })),
    sValidator('json', NotificationSettingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
