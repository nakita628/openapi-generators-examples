import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { NotificationSettingSchema } from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification_settings',
    tbValidator(
      'query',
      Type.Object({
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'filter[notification_profile_id][eq]': Type.Optional(
          Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
        ),
        'filter[notification_channel][eq]': Type.Optional(
          Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
        ),
        'filter[notification_event_condition_id][eq]': Type.Optional(
          Type.String({ examples: ['12455643-3cf1-4683-ad23-1cd32f7d5e0a'] }),
        ),
        'filter[associated_record_type][eq]': Type.Optional(
          Type.Union([Type.Literal('account'), Type.Literal('phone_number')], {
            examples: ['phone_number'],
          }),
        ),
        'filter[status][eq]': Type.Optional(
          Type.Union(
            [
              Type.Literal('enabled'),
              Type.Literal('enable-received'),
              Type.Literal('enable-pending'),
              Type.Literal('enable-submtited'),
              Type.Literal('delete-received'),
              Type.Literal('delete-pending'),
              Type.Literal('delete-submitted'),
              Type.Literal('deleted'),
            ],
            { examples: ['enable-received'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification_settings', tbValidator('json', NotificationSettingSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notification_settings/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification_settings/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
