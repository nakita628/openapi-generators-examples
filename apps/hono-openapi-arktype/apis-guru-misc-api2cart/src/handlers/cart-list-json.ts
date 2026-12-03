import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const cartListJsonHandler = new Hono().get(
  '/cart.list.json',
  describeRoute({
    deprecated: true,
    description: 'Get list of supported carts',
    operationId: 'CartList',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({
                  'supported_carts?': type(
                    type({
                      'cart_id?': 'string',
                      'cart_name?': 'string',
                      'cart_versions?': 'string',
                      'params?': 'string[]',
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
    security: [{ api_key: [] }],
    tags: ['cart'],
  }),
  (c) => { throw new Error('Not implemented') },
)
