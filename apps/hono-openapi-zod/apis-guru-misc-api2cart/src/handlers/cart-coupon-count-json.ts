import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartCouponCountJsonHandler = new Hono().get(
  '/cart.coupon.count.json',
  describeRoute({
    description: 'Get cart coupons count.',
    operationId: 'CartCouponCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ coupons_count: z.string().exactOptional() }).exactOptional(),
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
      date_start_from: z.string().exactOptional(),
      date_start_to: z.string().exactOptional(),
      date_end_from: z.string().exactOptional(),
      date_end_to: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
