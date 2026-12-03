import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CustomerAddSchema } from '../components'

export const customerAddJsonHandler = new Hono().post(
  '/customer.add.json',
  describeRoute({
    description: 'Add customer into store.',
    operationId: 'CustomerAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'customer_id?': 'string' }),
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
  validator('json', CustomerAddSchema),
  (c) => { throw new Error('Not implemented') },
)
