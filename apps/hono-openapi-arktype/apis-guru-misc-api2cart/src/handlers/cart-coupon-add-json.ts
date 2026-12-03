import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CartCouponAddSchema } from '../components'

export const cartCouponAddJsonHandler = new Hono().post(
  '/cart.coupon.add.json',
  describeRoute({
    description: 'Create new coupon',
    operationId: 'CartCouponAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'coupon_id?': 'string' }),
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
  validator('json', CartCouponAddSchema),
  (c) => { throw new Error('Not implemented') },
)
