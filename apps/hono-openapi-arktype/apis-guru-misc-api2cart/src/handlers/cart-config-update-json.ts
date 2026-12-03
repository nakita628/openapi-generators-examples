import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CartConfigUpdateSchema } from '../components'

export const cartConfigUpdateJsonHandler = new Hono().put(
  '/cart.config.update.json',
  describeRoute({
    deprecated: true,
    description: 'Use this API method to update custom data in client database.',
    operationId: 'CartConfigUpdate',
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
    tags: ['cart'],
  }),
  validator('json', CartConfigUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
