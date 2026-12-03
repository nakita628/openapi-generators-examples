import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  describeRoute({
    description: 'Delete variant.',
    operationId: 'ProductVariantDelete',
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
  validator('query', z.object({ id: z.string(), product_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
