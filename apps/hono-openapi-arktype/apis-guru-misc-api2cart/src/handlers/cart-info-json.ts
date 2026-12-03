import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CartSchema } from '../components'

export const cartInfoJsonHandler = new Hono().get(
  '/cart.info.json',
  describeRoute({
    description: 'Get cart information',
    operationId: 'CartInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': CartSchema,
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
  validator(
    'query',
    type({
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
