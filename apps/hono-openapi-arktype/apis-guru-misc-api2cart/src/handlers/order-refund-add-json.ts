import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'result?': type({ 'refund_id?': 'string' }),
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
    tags: ['order'],
  }),
  validator('json', OrderRefundAddSchema),
  (c) => { throw new Error('Not implemented') },
)
