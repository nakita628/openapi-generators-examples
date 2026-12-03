import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OrderRefundAddSchema } from '../components'

export const orderRefundAddJsonHandler = new Hono().post(
  '/order.refund.add.json',
  describeRoute({
    description: 'Add a refund to the order.',
    operationId: 'OrderRefundAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ refund_id: z.string().exactOptional() }).exactOptional(),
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
    tags: ['order'],
  }),
  validator('json', OrderRefundAddSchema),
  (c) => { throw new Error('Not implemented') },
)
