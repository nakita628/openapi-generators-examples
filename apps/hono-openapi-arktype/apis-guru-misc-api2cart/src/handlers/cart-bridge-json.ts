import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const cartBridgeJsonHandler = new Hono().get(
  '/cart.bridge.json',
  describeRoute({
    description: 'Get bridge key and store key',
    operationId: 'CartBridge',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'bridge?': 'string', 'store_key?': 'string' }),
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
