import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const productFieldsJsonHandler = new Hono().get(
  '/product.fields.json',
  describeRoute({
    description: 'Retrieve all available fields for product item in store.',
    operationId: 'ProductFields',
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
    tags: ['product'],
  }),
  (c) => { throw new Error('Not implemented') },
)
