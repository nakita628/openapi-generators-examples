import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const orderStatusListJsonHandler = new Hono().get(
  '/order.status.list.json',
  describeRoute({
    description: 'Retrieve list of statuses',
    operationId: 'OrderStatusList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'cart_order_statuses?': type(
                    type({ 'id?': 'string', 'name?': 'string' }),
                  ).array(),
                }),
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
  validator('query', type({ 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
