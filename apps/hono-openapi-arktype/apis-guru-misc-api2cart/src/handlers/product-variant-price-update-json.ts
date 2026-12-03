import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductVariantPriceUpdateSchema } from '../components'

export const productVariantPriceUpdateJsonHandler = new Hono().put(
  '/product.variant.price.update.json',
  describeRoute({
    description: 'Update some prices of the product variant.',
    operationId: 'ProductVariantPriceUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'updated_items?': 'number.integer' }),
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
  validator('json', ProductVariantPriceUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
