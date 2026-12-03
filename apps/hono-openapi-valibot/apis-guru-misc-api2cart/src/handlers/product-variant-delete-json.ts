import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const productVariantDeleteJsonHandler = new Hono().delete(
  '/product.variant.delete.json',
  describeRoute({
    description: 'Delete variant.',
    operationId: 'ProductVariantDelete',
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
  validator('query', v.object({ id: v.string(), product_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
