import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { NotificationStatusQueryEnumSchema } from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
        notification_setting_id: Type.Optional(Type.Array(Type.String())),
        order_by: Type.Optional(Type.String({ default: 'id[DESC]' })),
        search: Type.Optional(Type.String({ maxLength: 100 })),
        status: Type.Optional(Type.Array(NotificationStatusQueryEnumSchema)),
        filter: Type.Optional(Type.String()),
        to: Type.Optional(Type.String()),
        from: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:notification_id',
    tbValidator('param', Type.Object({ notification_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/:notification_id/logs',
    tbValidator('param', Type.Object({ notification_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String()),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
      }),
    ),
    tbValidator('header', Type.Object({ 'skip-count': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/:notification_id/replay',
    tbValidator('param', Type.Object({ notification_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
