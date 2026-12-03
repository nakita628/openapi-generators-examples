import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductImageAddSchema } from '../components'

export const productImageAddJsonHandler = new Hono().post(
  '/product.image.add.json',
  describeRoute({
    description: 'Add image to product',
    operationId: 'ProductImageAdd',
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
  validator('json', ProductImageAddSchema),
  (c) => { throw new Error('Not implemented') },
)
