import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotificationChannelSchema } from '../components'

export const notificationChannelsHandler = new Hono()
  .get(
    '/notification_channels',
    sValidator(
      'query',
      z.object({
        'page[number]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        'page[size]': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(250),
          )
          .default(20)
          .exactOptional(),
        'filter[channel_type_id][eq]': z
          .enum(['webhook', 'sms', 'email', 'voice'])
          .meta({ examples: ['webhook'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification_channels', sValidator('json', NotificationChannelSchema), (c) => { throw new Error('Not implemented') })
  .get('/notification_channels/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/notification_channels/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/notification_channels/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', NotificationChannelSchema),
    (c) => { throw new Error('Not implemented') },
  )
