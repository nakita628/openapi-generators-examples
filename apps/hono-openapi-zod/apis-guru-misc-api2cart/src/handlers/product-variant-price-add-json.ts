import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProductVariantPriceAddSchema } from '../components'

export const productVariantPriceAddJsonHandler = new Hono().post(
  '/product.variant.price.add.json',
  describeRoute({
    description: 'Add some prices to the product variant.',
    operationId: 'ProductVariantPriceAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ status: z.string().exactOptional() }).exactOptional(),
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
  validator('json', ProductVariantPriceAddSchema),
  (c) => { throw new Error('Not implemented') },
)
