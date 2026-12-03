import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const categoryFindJsonHandler = new Hono().get(
  '/category.find.json',
  describeRoute({
    description: 'Search category in store. "Laptop" is specified here by default.',
    operationId: 'CategoryFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'category?': type(
                    type({ 'description?': 'string', 'id?': 'string', 'name?': 'string' }),
                  ).array(),
                }),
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
  validator(
    'query',
    type({
      find_value: 'string',
      'find_where?': 'string',
      'find_params?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
