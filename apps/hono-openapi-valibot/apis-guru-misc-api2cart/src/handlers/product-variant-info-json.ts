import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: ProductSchema,
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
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
    v.object({
      params: v.optional(v.string(), 'id,name,description,price'),
      exclude: v.optional(v.string()),
      id: v.string(),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
