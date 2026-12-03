import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categorizeHandler = new Hono().post(
  '/categorize',
  tbValidator(
    'form',
    Type.Object({
      type: Type.String({ description: 'type of the transaction (default: unknown)' }),
      value: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      wording: Type.String({ description: 'label of the transaction' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
