import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const queryHandler = new Hono()
  .get(
    '/query/jobs',
    tbValidator(
      'query',
      Type.Object({
        queryStatus: Type.Optional(
          Type.Union([
            Type.Literal('accepted'),
            Type.Literal('in_progress'),
            Type.Literal('completed'),
            Type.Literal('failed'),
            Type.Literal('cancelled'),
          ]),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/query/jobs',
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
    '/query/jobs/:job-id',
    tbValidator(
      'param',
      Type.Object({ 'job-id': Type.String({ format: 'uuid', minLength: 36, maxLength: 36 }) }),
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
  .delete(
    '/query/jobs/:job-id',
    tbValidator(
      'param',
      Type.Object({ 'job-id': Type.String({ format: 'uuid', minLength: 64, maxLength: 64 }) }),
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
