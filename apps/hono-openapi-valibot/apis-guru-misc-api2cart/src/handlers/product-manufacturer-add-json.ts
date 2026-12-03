import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ manufacturer_id: v.string() })),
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
  validator('query', v.object({ product_id: v.string(), manufacturer: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
