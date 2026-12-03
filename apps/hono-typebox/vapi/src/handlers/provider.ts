import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const providerHandler = new Hono()
  .get(
    '/provider/:provider/:resourceName',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
        resourceName: Type.Literal('pronunciation-dictionary'),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        id: Type.Optional(Type.String()),
        resourceId: Type.Optional(Type.String()),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
        sortBy: Type.Optional(
          Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
        updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/provider/:provider/:resourceName',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
        resourceName: Type.Literal('pronunciation-dictionary'),
      }),
    ),
    tbValidator('header', Type.Object({ 'content-type': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/provider/:provider/:resourceName/:id',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
        resourceName: Type.Literal('pronunciation-dictionary'),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/provider/:provider/:resourceName/:id',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
        resourceName: Type.Literal('pronunciation-dictionary'),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/provider/:provider/:resourceName/:id',
    tbValidator(
      'param',
      Type.Object({
        provider: Type.Union([Type.Literal('cartesia'), Type.Literal('11labs')]),
        resourceName: Type.Literal('pronunciation-dictionary'),
        id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
