import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const cartGiftcardAddJsonHandler = new Hono().post(
  '/cart.giftcard.add.json',
  tbValidator(
    'query',
    Type.Object({
      amount: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
      code: Type.Optional(Type.String()),
      owner_email: Type.Optional(Type.String()),
      recipient_email: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
