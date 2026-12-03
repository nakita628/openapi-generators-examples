import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const categoryUnassignJsonHandler = new Hono().post(
  '/category.unassign.json',
  describeRoute({
    description: 'Unassign category to product',
    operationId: 'CategoryUnassign',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({}),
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
    tags: ['category'],
  }),
  validator('query', type({ category_id: 'string', product_id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
