import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const personHandler = new Hono()
  .get(
    '/person/:personId',
    tbValidator(
      'param',
      Type.Object({
        personId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ language: Type.Optional(Type.String({ examples: ['en'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/person/:personId/combined_credits',
    tbValidator(
      'param',
      Type.Object({
        personId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ language: Type.Optional(Type.String({ examples: ['en'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
