import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const productStoreAssignJsonHandler = new Hono().post(
  '/product.store.assign.json',
  describeRoute({
    description: 'Assign product to store',
    operationId: 'ProductStoreAssign',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ product_id: z.string(), store_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
