import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const recordsHandler = new Hono().get(
  '/records',
  tbValidator(
    'query',
    Type.Object({
      year: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1869,
            () => 'must be >= 1869',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      team: Type.Optional(Type.String()),
      conference: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
