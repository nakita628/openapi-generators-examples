import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const couponsHandler = new Hono().post(
  '/coupons',
  tbValidator(
    'json',
    Type.Object({
      collectionId: Type.String({
        description: 'The id of the coupon collection for which the coupons will be created',
        examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
      }),
      coupons: Type.Array(
        Type.String({ description: 'Name of the coupon', examples: ['Uf12AF'] }),
        { minItems: 1, maxItems: 10000, uniqueItems: true },
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
