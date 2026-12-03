import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CustomObjectRecordWithOnlyCustomFieldsSchema } from '../components'

export const objectsHandler = new Hono()
  .post(
    '/objects/batch/default/:object',
    tbValidator('param', Type.Object({ object: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/definitions/default',
    tbValidator('query', Type.Object({ select: Type.Optional(Type.Literal('type')) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/definitions/default',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/definitions/default/:object',
    tbValidator('param', Type.Object({ object: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/definitions/default/:object',
    tbValidator('param', Type.Object({ object: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/jobs',
    tbValidator(
      'query',
      Type.Object({
        pageSize: Type.Optional(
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
        cursor: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/jobs',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/jobs/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/jobs/:id/errors',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/jobs/:id/files',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
        'content-type': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/migrations',
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/records/default/:object',
    tbValidator('param', Type.Object({ object: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String()),
        ids: Type.Optional(Type.String()),
        pageSize: Type.Optional(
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
        cursor: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/objects/records/default/:object',
    tbValidator('param', Type.Object({ object: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/objects/records/default/:object/:id',
    tbValidator(
      'param',
      Type.Object({ object: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/objects/records/default/:object/:id',
    tbValidator(
      'param',
      Type.Object({ object: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'if-match': Type.Optional(Type.String()),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/objects/records/default/:object/:id',
    tbValidator(
      'param',
      Type.Object({ object: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/objects/records/default/:object/:id',
    tbValidator(
      'param',
      Type.Object({ object: Type.String(), id: Type.String({ format: 'uuid' }) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'zuora-track-id': Type.Optional(Type.String({ maxLength: 64 })),
        'zuora-entity-ids': Type.Optional(Type.String()),
        authorization: Type.String(),
        'zuora-version': Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    tbValidator('json', CustomObjectRecordWithOnlyCustomFieldsSchema),
    (c) => { throw new Error('Not implemented') },
  )
