import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OrderAddSchema } from '../components'

export const orderAddJsonHandler = new Hono().post(
  '/order.add.json',
  describeRoute({
    description: 'Add a new order to the cart.',
    operationId: 'OrderAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'order_id?': 'string' }),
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
  validator('json', OrderAddSchema),
  (c) => { throw new Error('Not implemented') },
)
