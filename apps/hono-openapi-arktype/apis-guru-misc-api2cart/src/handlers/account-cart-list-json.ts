import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  describeRoute({
    description: 'Get list of carts.',
    operationId: 'AccountCartList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'carts?': type(
                    type({
                      'cart_id?': 'string',
                      'id?': 'string',
                      'store_key?': 'string',
                      'total_calls?': 'string',
                      'url?': 'string',
                    }),
                  ).array(),
                  'carts_count?': 'number.integer',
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
    security: [{ api_key: [] }],
    tags: ['account'],
  }),
  validator(
    'query',
    type({
      'params?': 'string',
      'exclude?': 'string',
      'request_from_date?': 'string',
      'request_to_date?': 'string',
      'store_url?': 'string',
      'store_key?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
