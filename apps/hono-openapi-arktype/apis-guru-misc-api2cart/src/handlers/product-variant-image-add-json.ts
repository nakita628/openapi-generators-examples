import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductVariantImageAddSchema } from '../components'

export const productVariantImageAddJsonHandler = new Hono().post(
  '/product.variant.image.add.json',
  describeRoute({
    description: 'Add image to product',
    operationId: 'ProductVariantImageAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'id?': 'string', 'image_path?': 'string' }),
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
  validator('json', ProductVariantImageAddSchema),
  (c) => { throw new Error('Not implemented') },
)
