import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProductVariantAddSchema } from '../components'

export const productVariantAddJsonHandler = new Hono().post(
  '/product.variant.add.json',
  describeRoute({
    description: 'Add variant to product.',
    operationId: 'ProductVariantAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ product_variant_id: v.string() })),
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
  validator('json', ProductVariantAddSchema),
  (c) => { throw new Error('Not implemented') },
)
