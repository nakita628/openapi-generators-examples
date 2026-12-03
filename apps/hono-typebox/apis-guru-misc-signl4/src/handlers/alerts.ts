import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AlertAnnotationInfoSchema,
  AlertFilterPublicSchema,
  ChangeAlertStatusFilterInfoSchema,
  ChangeAlertStatusInfoSchema,
  ChangeAlertStatusMultipleInfoSchema,
  RaiseAlertInfoSchema,
} from '../components'

export const alertsHandler = new Hono()
  .post('/alerts', tbValidator('json', RaiseAlertInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/acknowledgeAll',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    tbValidator('json', ChangeAlertStatusFilterInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/acknowledgeMultiple',
    tbValidator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/closeAll',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    tbValidator('json', ChangeAlertStatusFilterInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/closeMultiple',
    tbValidator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/paged',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        userId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', AlertFilterPublicSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/report',
    tbValidator('query', Type.Object({ userId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/undoAcknowledgeMultiple',
    tbValidator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/undoCloseMultiple',
    tbValidator('json', ChangeAlertStatusMultipleInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/alerts/:alertId', tbValidator('param', Type.Object({ alertId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/alerts/:alertId/acknowledge',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    tbValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/annotate',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    tbValidator('json', AlertAnnotationInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/annotations',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/attachments/:attachmentId',
    tbValidator('param', Type.Object({ alertId: Type.String(), attachmentId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        width: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        height: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        scale: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/close',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    tbValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/notifications',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/alerts/:alertId/overview',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoAcknowledge',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    tbValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/alerts/:alertId/undoClose',
    tbValidator('param', Type.Object({ alertId: Type.String() })),
    tbValidator('json', ChangeAlertStatusInfoSchema),
    (c) => { throw new Error('Not implemented') },
  )
