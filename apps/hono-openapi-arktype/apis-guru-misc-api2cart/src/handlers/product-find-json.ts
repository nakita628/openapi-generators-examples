import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  describeRoute({
    description: 'Search product in store catalog. "Apple" is specified here by default.',
    operationId: 'ProductFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'product?': type(
                    type({
                      'description?': 'string',
                      'id?': 'string',
                      'name?': 'string',
                      'price?': 'number',
                    }),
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
    tags: ['product'],
  }),
  validator(
    'query',
    type({
      find_value: 'string',
      'find_where?': 'string',
      'find_params?': 'string',
      'find_what?': 'string',
      'lang_id?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
