import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const productDeleteJsonHandler = new Hono().delete(
  '/product.delete.json',
  describeRoute({
    description: 'Product delete',
    operationId: 'ProductDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ delete_items: z.int().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
