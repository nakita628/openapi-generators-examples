import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ChildSchema } from '../components'

export const productChildItemInfoJsonHandler = new Hono().get(
  '/product.child_item.info.json',
  describeRoute({
    description: 'Get child for specific product.',
    operationId: 'ProductChildItemInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': ChildSchema,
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
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      product_id: 'string',
      id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'currency_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
