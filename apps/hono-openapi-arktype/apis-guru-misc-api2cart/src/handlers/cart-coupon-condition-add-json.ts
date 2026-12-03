import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'result?': type({ 'status?': 'boolean' }),
                'return_code?': 'number.integer',
                'return_message?': 'string',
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
