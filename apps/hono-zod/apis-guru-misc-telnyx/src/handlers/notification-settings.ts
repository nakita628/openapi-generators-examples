import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NotificationSettingSchema } from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification_settings',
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
        'filter[notification_profile_id][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[notification_channel][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[notification_event_condition_id][eq]': z
          .string()
          .meta({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })
          .exactOptional(),
        'filter[associated_record_type][eq]': z
          .enum(['account', 'phone_number'])
          .meta({ examples: ['phone_number'] })
          .exactOptional(),
        'filter[status][eq]': z
          .enum([
            'enabled',
            'enable-received',
            'enable-pending',
            'enable-submtited',
            'delete-received',
            'delete-pending',
            'delete-submitted',
            'deleted',
          ])
          .meta({ examples: ['enable-received'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification_settings', sValidator('json', NotificationSettingSchema), (c) => { throw new Error('Not implemented') })
  .get('/notification_settings/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/notification_settings/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
