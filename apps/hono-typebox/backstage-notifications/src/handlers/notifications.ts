import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  NotificationSeveritySchema,
  OrderFieldSchema,
  NotificationSendOptionsSchema,
  UpdateNotificationsRequestSchema,
} from '../components'

export const notificationsHandler = new Hono()
  .get(
    '/notifications',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        orderField: Type.Optional(OrderFieldSchema),
        topic: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        read: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        saved: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        createdAfter: Type.Optional(Type.String()),
        minimumSeverity: Type.Optional(NotificationSeveritySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/notifications', tbValidator('json', NotificationSendOptionsSchema), (c) => { throw new Error('Not implemented') })
  .post('/notifications/update', tbValidator('json', UpdateNotificationsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/notifications/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
