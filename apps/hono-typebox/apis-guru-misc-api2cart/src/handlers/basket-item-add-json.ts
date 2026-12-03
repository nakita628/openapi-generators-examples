import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const basketItemAddJsonHandler = new Hono().post(
  '/basket.item.add.json',
  tbValidator(
    'query',
    Type.Object({
      customer_id: Type.String(),
      product_id: Type.String(),
      variant_id: Type.Optional(Type.String()),
      quantity: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({
              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              default: '0',
            }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      store_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
