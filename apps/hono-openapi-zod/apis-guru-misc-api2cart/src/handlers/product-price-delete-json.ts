import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const productPriceDeleteJsonHandler = new Hono().delete(
  '/product.price.delete.json',
  describeRoute({
    description: 'Delete some prices of the product',
    operationId: 'ProductPriceDelete',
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
    z.object({ product_id: z.string(), group_prices: z.string().exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
