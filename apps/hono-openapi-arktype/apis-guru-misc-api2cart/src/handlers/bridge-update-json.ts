import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const bridgeUpdateJsonHandler = new Hono().post(
  '/bridge.update.json',
  describeRoute({
    description: 'Update bridge in the store.',
    operationId: 'BridgeUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'updated?': 'boolean' }),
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
    tags: ['bridge'],
  }),
  (c) => { throw new Error('Not implemented') },
)
