import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  describeRoute({
    description: 'Delete variant.',
    operationId: 'ProductVariantDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'deleted?': 'string' }),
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
  validator('query', type({ id: 'string', product_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
