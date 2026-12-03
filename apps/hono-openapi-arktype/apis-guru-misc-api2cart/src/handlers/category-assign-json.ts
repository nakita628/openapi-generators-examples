import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const categoryAssignJsonHandler = new Hono().post(
  '/category.assign.json',
  describeRoute({
    description: 'Assign category to product',
    operationId: 'CategoryAssign',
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
  validator('query', type({ product_id: 'string', category_id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
