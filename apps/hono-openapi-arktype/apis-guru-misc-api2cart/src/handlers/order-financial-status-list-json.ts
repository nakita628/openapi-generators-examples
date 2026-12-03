import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const orderFinancialStatusListJsonHandler = new Hono().get(
  '/order.financial_status.list.json',
  describeRoute({
    description: 'Retrieve list of financial statuses',
    operationId: 'OrderFinancialStatusList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'order_financial_statuses?': type(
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
