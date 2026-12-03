import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const customerGroupAddJsonHandler = new Hono().post(
  '/customer.group.add.json',
  describeRoute({
    description: 'Create customer group.',
    operationId: 'CustomerGroupAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({}),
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
  validator('query', type({ name: 'string', 'store_id?': 'string', 'stores_ids?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
