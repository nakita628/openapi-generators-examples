import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productPriceDeleteJsonHandler = new Hono().delete(
  '/product.price.delete.json',
  describeRoute({
    description: 'Delete some prices of the product',
    operationId: 'ProductPriceDelete',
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
  validator('query', type({ product_id: 'string', 'group_prices?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
