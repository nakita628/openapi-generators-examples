import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProductSchema } from '../components'

export const productVariantInfoJsonHandler = new Hono().get(
  '/product.variant.info.json',
  describeRoute({
    description: 'Get variant info.',
    operationId: 'ProductVariantInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: ProductSchema.exactOptional(),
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
    z.object({
      params: z.string().default('id,name,description,price').exactOptional(),
      exclude: z.string().exactOptional(),
      id: z.string(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
