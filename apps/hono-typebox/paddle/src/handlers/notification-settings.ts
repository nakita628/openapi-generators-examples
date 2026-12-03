import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  NotificationSettingTrafficSourceSchema,
  NotificationSettingCreateSchema,
  NotificationSettingUpdateSchema,
} from '../components'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '200' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 200,
              () => 'must be <= 200',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        traffic_source: Type.Optional(NotificationSettingTrafficSourceSchema),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notification-settings', tbValidator('json', NotificationSettingCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/notification-settings/:notification_setting_id',
    tbValidator('param', Type.Object({ notification_setting_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notification-settings/:notification_setting_id',
    tbValidator('param', Type.Object({ notification_setting_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/:notification_setting_id',
    tbValidator('param', Type.Object({ notification_setting_id: Type.String() })),
    tbValidator('json', NotificationSettingUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
