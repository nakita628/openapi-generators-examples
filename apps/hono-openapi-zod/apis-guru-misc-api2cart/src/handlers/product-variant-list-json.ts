import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProductSchema } from '../components'

export const productVariantListJsonHandler = new Hono().get(
  '/product.variant.list.json',
  describeRoute({
    description: 'Get list variants.',
    operationId: 'ProductVariantList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({ variant: z.array(ProductSchema).exactOptional() })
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
  validator(
    'query',
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      params: z.string().default('id,name,description,price').exactOptional(),
      exclude: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      category_id: z.string().exactOptional(),
      product_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
