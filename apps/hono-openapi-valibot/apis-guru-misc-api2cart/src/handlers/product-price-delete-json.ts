import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ deleted: v.string() })),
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
  validator('query', v.object({ product_id: v.string(), group_prices: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
