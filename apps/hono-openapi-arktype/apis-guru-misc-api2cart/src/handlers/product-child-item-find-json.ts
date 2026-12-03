import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const productChildItemFindJsonHandler = new Hono().get(
  '/product.child_item.find.json',
  describeRoute({
    description:
      'Search product child item (bundled item or configurable product variant) in store catalog.',
    operationId: 'ProductChildItemFind',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'children?': 'unknown' }),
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
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
