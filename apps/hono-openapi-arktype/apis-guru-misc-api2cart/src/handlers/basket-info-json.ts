import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BasketSchema } from '../components'

export const basketInfoJsonHandler = new Hono().get(
  '/basket.info.json',
  describeRoute({
    description: 'Retrieve basket information.',
    operationId: 'BasketInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': BasketSchema,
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
    tags: ['basket'],
  }),
  validator(
    'query',
    type({
      id: 'string',
      'store_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
