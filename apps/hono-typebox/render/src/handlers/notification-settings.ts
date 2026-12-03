import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const notificationSettingsHandler = new Hono()
  .get(
    '/notification-settings/owners/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/owners/:ownerId',
    tbValidator('param', Type.Object({ ownerId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        emailEnabled: Type.Optional(Type.Boolean()),
        previewNotificationsEnabled: Type.Optional(Type.Boolean()),
        notificationsToSend: Type.Optional(
          Type.Union([Type.Literal('none'), Type.Literal('failure'), Type.Literal('all')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification-settings/overrides',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.Optional(Type.Array(Type.String())),
        serviceId: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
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
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notification-settings/overrides/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/notification-settings/overrides/services/:serviceId',
    tbValidator('param', Type.Object({ serviceId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        previewNotificationsEnabled: Type.Optional(
          Type.Union([Type.Literal('default'), Type.Literal('false'), Type.Literal('true')]),
        ),
        notificationsToSend: Type.Optional(
          Type.Union([
            Type.Literal('default'),
            Type.Literal('none'),
            Type.Literal('failure'),
            Type.Literal('all'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
