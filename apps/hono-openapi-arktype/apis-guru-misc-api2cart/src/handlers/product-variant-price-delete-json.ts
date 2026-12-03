import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productVariantPriceDeleteJsonHandler = new Hono().delete(
  '/product.variant.price.delete.json',
  describeRoute({
    description: 'Delete some prices of the product variant.',
    operationId: 'ProductVariantPriceDelete',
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
  validator('query', type({ id: 'string', 'group_prices?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
