import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const cartCouponConditionAddJsonHandler = new Hono().post(
  '/cart.coupon.condition.add.json',
  sValidator(
    'query',
    v.object({
      store_id: v.optional(v.string()),
      coupon_id: v.string(),
      target: v.optional(v.string(), 'coupon_prerequisite'),
      entity: v.picklist(['order', 'order_shipping_address', 'product', 'customer']),
      key: v.picklist([
        'total',
        'subtotal',
        'shipping_total',
        'total_quantity',
        'total_weight',
        'country',
        'product_id',
        'variant_id',
        'category_id',
        'customer_id',
        'item_price',
        'item_total_price',
        'item_quantity',
      ]),
      operator: v.picklist(['==', '<', '<=', '>', '>=', 'ONE_OF']),
      value: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
