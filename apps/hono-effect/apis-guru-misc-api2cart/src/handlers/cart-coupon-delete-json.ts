import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const cartCouponDeleteJsonHandler = new Hono().delete(
  '/cart.coupon.delete.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ id: Schema.String, store_id: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
