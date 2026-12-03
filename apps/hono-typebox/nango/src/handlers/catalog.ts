import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const catalogHandler = new Hono()
  .get(
    '/catalog/providers',
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        page: Type.Optional(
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
    '/catalog/providers/:provider',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalog/providers/:provider/functions',
    tbValidator('param', Type.Object({ provider: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('sync'), Type.Literal('tool')])),
        search: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        page: Type.Optional(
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
    '/catalog/providers/:provider/functions/:name',
    tbValidator('param', Type.Object({ provider: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(Type.Union([Type.Literal('sync'), Type.Literal('tool')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
