import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const cartCouponConditionAddJsonHandler = new Hono().post(
  '/cart.coupon.condition.add.json',
  tbValidator(
    'query',
    Type.Object({
      store_id: Type.Optional(Type.String()),
      coupon_id: Type.String(),
      target: Type.Optional(Type.String({ default: 'coupon_prerequisite' })),
      entity: Type.Union([
        Type.Literal('order'),
        Type.Literal('order_shipping_address'),
        Type.Literal('product'),
        Type.Literal('customer'),
      ]),
      key: Type.Union([
        Type.Literal('total'),
        Type.Literal('subtotal'),
        Type.Literal('shipping_total'),
        Type.Literal('total_quantity'),
        Type.Literal('total_weight'),
        Type.Literal('country'),
        Type.Literal('product_id'),
        Type.Literal('variant_id'),
        Type.Literal('category_id'),
        Type.Literal('customer_id'),
        Type.Literal('item_price'),
        Type.Literal('item_total_price'),
        Type.Literal('item_quantity'),
      ]),
      operator: Type.Union([
        Type.Literal('=='),
        Type.Literal('<'),
        Type.Literal('<='),
        Type.Literal('>'),
        Type.Literal('>='),
        Type.Literal('ONE_OF'),
      ]),
      value: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
