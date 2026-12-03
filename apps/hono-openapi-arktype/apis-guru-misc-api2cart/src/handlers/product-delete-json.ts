import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productDeleteJsonHandler = new Hono().delete(
  '/product.delete.json',
  describeRoute({
    description: 'Product delete',
    operationId: 'ProductDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'delete_items?': 'number.integer' }),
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
  validator('query', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
