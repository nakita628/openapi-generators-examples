import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const cartCouponConditionAddJsonHandler = new Hono().post(
  '/cart.coupon.condition.add.json',
  sValidator(
    'query',
    type({
      'store_id?': 'string',
      coupon_id: 'string',
      'target?': 'string',
      entity: "'order' | 'order_shipping_address' | 'product' | 'customer'",
      key: "'total' | 'subtotal' | 'shipping_total' | 'total_quantity' | 'total_weight' | 'country' | 'product_id' | 'variant_id' | 'category_id' | 'customer_id' | 'item_price' | 'item_total_price' | 'item_quantity'",
      operator: "'==' | '<' | '<=' | '>' | '>=' | 'ONE_OF'",
      value: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
