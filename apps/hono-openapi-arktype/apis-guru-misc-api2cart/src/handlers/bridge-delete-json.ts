import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const bridgeDeleteJsonHandler = new Hono().post(
  '/bridge.delete.json',
  describeRoute({
    description: 'Delete bridge from the store.',
    operationId: 'BridgeDelete',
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
    tags: ['bridge'],
  }),
  (c) => { throw new Error('Not implemented') },
)
