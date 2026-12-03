import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ItemFieldsSchema } from '../components'

export const moviesHandler = new Hono()
  .get(
    '/Movies/:itemId/Similar',
    tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        excludeArtistIds: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        limit: Type.Optional(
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
        fields: Type.Optional(Type.Array(ItemFieldsSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Movies/Recommendations',
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        parentId: Type.Optional(Type.String({ format: 'uuid' })),
        fields: Type.Optional(Type.Array(ItemFieldsSchema)),
        categoryLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        itemLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '8' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
