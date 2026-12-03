import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const districtsHandler = new Hono().get(
  '/districts/:year',
  tbValidator(
    'param',
    Type.Object({
      year: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
