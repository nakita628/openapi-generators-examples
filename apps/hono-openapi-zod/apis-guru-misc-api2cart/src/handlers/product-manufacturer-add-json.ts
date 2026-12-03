import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const productManufacturerAddJsonHandler = new Hono().post(
  '/product.manufacturer.add.json',
  describeRoute({
    description: 'Add manufacturer to store and assign to product',
    operationId: 'ProductManufacturerAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ manufacturer_id: z.string().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ product_id: z.string(), manufacturer: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
