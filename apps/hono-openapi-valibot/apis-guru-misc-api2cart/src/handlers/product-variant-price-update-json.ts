import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProductVariantPriceUpdateSchema } from '../components'

export const productVariantPriceUpdateJsonHandler = new Hono().put(
  '/product.variant.price.update.json',
  describeRoute({
    description: 'Update some prices of the product variant.',
    operationId: 'ProductVariantPriceUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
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
  validator('json', ProductVariantPriceUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
