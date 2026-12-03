import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cartConfigJsonHandler = new Hono().get(
  '/cart.config.json',
  describeRoute({
    description: 'Get list of cart configs',
    operationId: 'CartConfig',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'db_prefix?': 'string',
                  'store_name?': 'string',
                  'store_url?': 'string',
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
    tags: ['cart'],
  }),
  validator('query', type({ 'params?': 'string', 'exclude?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
