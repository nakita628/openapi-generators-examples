import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductVariantPriceAddSchema } from '../components'

export const productVariantPriceAddJsonHandler = new Hono().post(
  '/product.variant.price.add.json',
  describeRoute({
    description: 'Add some prices to the product variant.',
    operationId: 'ProductVariantPriceAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'status?': 'string' }),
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
  validator('json', ProductVariantPriceAddSchema),
  (c) => { throw new Error('Not implemented') },
)
