import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const priceguideHandler = new Hono().get(
  '/priceguide/:id/transactions/summary',
  tbValidator('param', Type.Object({ id: Type.String() })),
  tbValidator(
    'query',
    Type.Object({
      number_of_months: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '3' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      condition: Type.Optional(Type.String({ default: 'used' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
