import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NotificationSettingSchema } from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification_settings',
    sValidator(
      'query',
      v.object({
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        'filter[notification_profile_id][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[notification_channel][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[notification_event_condition_id][eq]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] })),
        ),
        'filter[associated_record_type][eq]': v.optional(
          v.pipe(
            v.picklist(['account', 'phone_number']),
            v.metadata({ examples: ['phone_number'] }),
          ),
        ),
        'filter[status][eq]': v.optional(
          v.pipe(
            v.picklist([
              'enabled',
              'enable-received',
              'enable-pending',
              'enable-submtited',
              'delete-received',
              'delete-pending',
              'delete-submitted',
              'deleted',
            ]),
            v.metadata({ examples: ['enable-received'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification_settings', sValidator('json', NotificationSettingSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notification_settings/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification_settings/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
