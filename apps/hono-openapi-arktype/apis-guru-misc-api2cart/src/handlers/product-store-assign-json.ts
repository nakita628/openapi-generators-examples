import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'result?': type({ 'updated_items?': 'number.integer' }),
                'return_code?': 'number.integer',
                'return_message?': 'string',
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
  validator('query', type({ product_id: 'string', store_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
