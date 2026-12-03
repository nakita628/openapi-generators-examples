import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProductPriceAddSchema } from '../components'

export const productPriceAddJsonHandler = new Hono().post(
  '/product.price.add.json',
  describeRoute({
    description: 'Add some prices to the product.',
    operationId: 'ProductPriceAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ status: v.string() })),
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
  validator('json', ProductPriceAddSchema),
  (c) => { throw new Error('Not implemented') },
)
