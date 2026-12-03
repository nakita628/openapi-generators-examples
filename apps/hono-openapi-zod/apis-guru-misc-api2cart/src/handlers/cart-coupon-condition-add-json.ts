import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
              }),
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
    z.object({
      store_id: z.string().exactOptional(),
      coupon_id: z.string(),
      target: z.string().default('coupon_prerequisite').exactOptional(),
      entity: z.enum(['order', 'order_shipping_address', 'product', 'customer']),
      key: z.enum([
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
      operator: z.enum(['==', '<', '<=', '>', '>=', 'ONE_OF']),
      value: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
