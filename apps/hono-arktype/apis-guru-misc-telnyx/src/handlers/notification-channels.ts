import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotificationChannelSchema } from '../components'

export const notificationChannelsHandler = new Hono()
  .get(
    '/notification_channels',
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
        'filter[channel_type_id][eq]?': "'webhook' | 'sms' | 'email' | 'voice'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification_channels', sValidator('json', NotificationChannelSchema), (c) => { throw new Error('Not implemented') })
  .get('/notification_channels/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/notification_channels/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/notification_channels/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', NotificationChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
