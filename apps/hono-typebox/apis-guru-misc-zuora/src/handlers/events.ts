import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const eventsHandler = new Hono()
  .get(
    '/events/event-triggers',
    tbValidator(
      'query',
      Type.Object({
        baseObject: Type.Optional(Type.String()),
        eventTypeName: Type.Optional(Type.String()),
        active: Type.Optional(Type.String()),
        start: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/event-triggers',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/event-triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/event-triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/event-triggers/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String(),
        'zuora-entity-ids': Type.Optional(Type.String()),
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
