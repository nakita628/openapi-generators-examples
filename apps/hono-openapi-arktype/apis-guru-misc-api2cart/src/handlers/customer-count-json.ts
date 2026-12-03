import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const customerCountJsonHandler = new Hono().get(
  '/customer.count.json',
  describeRoute({
    description: 'Get number of customers from store.',
    operationId: 'CustomerCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'customers_count?': 'number.integer' }),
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
    tags: ['customer'],
  }),
  validator(
    'query',
    type({
      'group_id?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'store_id?': 'string',
      'customer_list_id?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
