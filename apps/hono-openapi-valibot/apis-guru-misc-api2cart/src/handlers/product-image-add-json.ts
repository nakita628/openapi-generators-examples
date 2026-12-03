import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.partial(v.object({ id: v.string(), image_path: v.string() })),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
