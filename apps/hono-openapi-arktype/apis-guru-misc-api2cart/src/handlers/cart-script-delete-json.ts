import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cartScriptDeleteJsonHandler = new Hono().delete(
  '/cart.script.delete.json',
  describeRoute({
    description: 'Remove script from the storefront',
    operationId: 'CartScriptDelete',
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
    tags: ['cart'],
  }),
  validator('query', type({ id: 'string', 'store_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
