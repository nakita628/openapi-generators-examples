import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/email-templates',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        eventTypeName: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/email-templates',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/email-templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/email-templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/email-templates/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/history',
    tbValidator('query', Type.Object({ accountId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/history/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/notification-definitions',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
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
        profileId: Type.Optional(Type.String({ format: 'uuid' })),
        eventTypeName: Type.Optional(Type.String()),
        emailTemplateId: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/notification-definitions',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/notification-definitions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/notification-definitions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/notification-definitions/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
