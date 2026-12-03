import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartCouponDeleteJsonHandler = new Hono().delete(
  '/cart.coupon.delete.json',
  describeRoute({
    description: 'Delete coupon',
    operationId: 'CartCouponDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ id: z.string(), store_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
