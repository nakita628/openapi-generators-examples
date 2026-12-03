import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const orderFulfillmentStatusListJsonHandler = new Hono().get(
  '/order.fulfillment_status.list.json',
  describeRoute({
    description: 'Retrieve list of fulfillment statuses',
    operationId: 'OrderFulfillmentStatusList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'order_fulfillment_statuses?': type(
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
  (c) => { throw new Error('Not implemented') },
)
