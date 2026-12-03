import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { JsonObjectSchema } from '../components'

export const entitiesHandler = new Hono()
  .get(
    '/entities',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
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
        filter: Type.Optional(Type.Array(Type.String())),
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
        after: Type.Optional(Type.String({ minLength: 1 })),
        order: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-uid/:uid',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/entities/by-uid/:uid',
    tbValidator('param', Type.Object({ uid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-name/:kind/:namespace/:name',
    tbValidator(
      'param',
      Type.Object({ kind: Type.String(), namespace: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-name/:kind/:namespace/:name/ancestry',
    tbValidator(
      'param',
      Type.Object({ kind: Type.String(), namespace: Type.String(), name: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/by-refs',
    tbValidator('query', Type.Object({ filter: Type.Optional(Type.Array(Type.String())) })),
    tbValidator(
      'json',
      Type.Object({
        entityRefs: Type.Array(Type.String()),
        fields: Type.Optional(Type.Array(Type.String())),
        query: Type.Optional(JsonObjectSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/entities/by-query',
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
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
        orderField: Type.Optional(
          Type.Array(Type.String({ description: 'A two-item tuple of [field, order].' })),
        ),
        cursor: Type.Optional(Type.String({ minLength: 1 })),
        filter: Type.Optional(Type.Array(Type.String())),
        totalItems: Type.Optional(Type.Union([Type.Literal('include'), Type.Literal('exclude')])),
        fullTextFilterTerm: Type.Optional(Type.String()),
        fullTextFilterFields: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/entities/by-query',
    tbValidator(
      'json',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(Type.Number()),
        offset: Type.Optional(Type.Number()),
        orderBy: Type.Optional(
          Type.Array(
            Type.Object({
              field: Type.String(),
              order: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
            }),
          ),
        ),
        fullTextFilter: Type.Optional(
          Type.Object({
            term: Type.Optional(Type.String()),
            fields: Type.Optional(Type.Array(Type.String())),
          }),
        ),
        fields: Type.Optional(Type.Array(Type.String())),
        totalItems: Type.Optional(
          Type.Union([Type.Literal('include'), Type.Literal('exclude')], {
            description:
              "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
          }),
        ),
        query: Type.Optional(JsonObjectSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
