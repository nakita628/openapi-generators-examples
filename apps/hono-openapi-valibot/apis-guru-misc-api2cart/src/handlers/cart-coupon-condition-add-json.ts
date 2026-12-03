import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cartCouponConditionAddJsonHandler = new Hono().post(
  '/cart.coupon.condition.add.json',
  describeRoute({
    description: 'Create new coupon condition',
    operationId: 'CartCouponConditionAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ status: v.boolean() })),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator(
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
