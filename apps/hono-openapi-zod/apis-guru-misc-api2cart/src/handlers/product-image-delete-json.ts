import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const productImageDeleteJsonHandler = new Hono().delete(
  '/product.image.delete.json',
  describeRoute({
    description: 'Delete image',
    operationId: 'ProductImageDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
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
  validator(
    'query',
    z.object({ product_id: z.string(), id: z.string(), store_id: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
