import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BrandSchema } from '../components'

export const productBrandListJsonHandler = new Hono().get(
  '/product.brand.list.json',
  describeRoute({
    description: 'Get list of brands from your store.',
    operationId: 'ProductBrandList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ product: z.array(BrandSchema).exactOptional() }).exactOptional(),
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
      params: z.string().default('id,name,short_description,active,url').exactOptional(),
      brand_ids: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
