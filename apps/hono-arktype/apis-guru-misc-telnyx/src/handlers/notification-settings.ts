import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotificationSettingSchema } from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification_settings',
    sValidator(
      'query',
      type({
        'page[number]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'page[size]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 250'),
        'filter[notification_profile_id][eq]?': 'string',
        'filter[notification_channel][eq]?': 'string',
        'filter[notification_event_condition_id][eq]?': 'string',
        'filter[associated_record_type][eq]?': "'account' | 'phone_number'",
        'filter[status][eq]?':
          "'enabled' | 'enable-received' | 'enable-pending' | 'enable-submtited' | 'delete-received' | 'delete-pending' | 'delete-submitted' | 'deleted'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification_settings', sValidator('json', NotificationSettingSchema), (c) => { throw new Error('Not implemented') })
  .get('/notification_settings/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/notification_settings/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
