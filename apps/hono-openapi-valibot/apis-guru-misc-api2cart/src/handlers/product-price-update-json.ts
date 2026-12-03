import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProductPriceUpdateSchema } from '../components'

export const productPriceUpdateJsonHandler = new Hono().put(
  '/product.price.update.json',
  describeRoute({
    description: 'Update some prices of the product.',
    operationId: 'ProductPriceUpdate',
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
  validator('json', ProductPriceUpdateSchema),
  (c) => { throw new Error('Not implemented') },
)
