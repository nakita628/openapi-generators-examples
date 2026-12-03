import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.partial(v.object({ refund_id: v.string() })),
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
    tags: ['order'],
  }),
  validator('json', OrderRefundAddSchema),
  (c) => { throw new Error('Not implemented') },
)
