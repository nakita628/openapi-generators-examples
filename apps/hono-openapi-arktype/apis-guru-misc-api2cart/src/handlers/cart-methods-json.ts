import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const cartMethodsJsonHandler = new Hono().get(
  '/cart.methods.json',
  describeRoute({
    description: 'Get list of cart methods',
    operationId: 'CartMethods',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'method?': 'string[]' }),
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
    tags: ['cart'],
  }),
  (c) => { throw new Error('Not implemented') },
)
