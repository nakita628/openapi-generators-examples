import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const termsHandler = new Hono()
  .get(
    '/terms/related',
    tbValidator('query', Type.Object({ terms: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms/suggested',
    tbValidator(
      'query',
      Type.Object({
        term: Type.String(),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '4' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10,
              () => 'must be <= 10',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
