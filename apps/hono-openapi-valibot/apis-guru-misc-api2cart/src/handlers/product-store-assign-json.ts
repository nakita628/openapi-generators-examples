import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const productStoreAssignJsonHandler = new Hono().post(
  '/product.store.assign.json',
  describeRoute({
    description: 'Assign product to store',
    operationId: 'ProductStoreAssign',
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
  validator('query', v.object({ product_id: v.string(), store_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
