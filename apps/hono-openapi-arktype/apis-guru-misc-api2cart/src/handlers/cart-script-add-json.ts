import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cartScriptAddJsonHandler = new Hono().post(
  '/cart.script.add.json',
  describeRoute({
    description: 'Add new script to the storefront',
    operationId: 'CartScriptAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'script_id?': 'string' }),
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
  validator(
    'query',
    type({
      'name?': 'string',
      'description?': 'string',
      'html?': 'string',
      'src?': 'string',
      'load_method?': 'string',
      'scope?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
