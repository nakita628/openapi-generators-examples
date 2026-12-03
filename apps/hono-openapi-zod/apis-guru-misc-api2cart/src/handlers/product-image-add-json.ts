import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                result: z
                  .object({
                    id: z.string().exactOptional(),
                    image_path: z.string().exactOptional(),
                  })
                  .exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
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
