import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductVariantAddSchema } from '../components'

export const productVariantAddJsonHandler = new Hono().post(
  '/product.variant.add.json',
  describeRoute({
    description: 'Add variant to product.',
    operationId: 'ProductVariantAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'product_variant_id?': 'string' }),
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
  validator('json', ProductVariantAddSchema),
  (c) => { throw new Error('Not implemented') },
)
