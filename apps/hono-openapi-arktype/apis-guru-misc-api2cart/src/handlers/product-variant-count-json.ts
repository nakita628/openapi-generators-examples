import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productVariantCountJsonHandler = new Hono().get(
  '/product.variant.count.json',
  describeRoute({
    description: 'Get count variants.',
    operationId: 'ProductVariantCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'variants_count?': 'string' }),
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
  validator(
    'query',
    type({
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'category_id?': 'string',
      product_id: 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
