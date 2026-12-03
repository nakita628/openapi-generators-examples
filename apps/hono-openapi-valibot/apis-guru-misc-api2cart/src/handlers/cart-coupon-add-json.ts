import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.partial(v.object({ coupon_id: v.string() })),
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
  validator('json', CartCouponAddSchema),
  (c) => { throw new Error('Not implemented') },
)
