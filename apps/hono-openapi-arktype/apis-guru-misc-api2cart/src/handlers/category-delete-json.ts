import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const categoryDeleteJsonHandler = new Hono().delete(
  '/category.delete.json',
  describeRoute({
    description: 'Delete category in store',
    operationId: 'CategoryDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'deleted?': 'boolean' }),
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
  validator('query', type({ id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
