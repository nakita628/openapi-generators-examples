import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const attributeUpdateJsonHandler = new Hono().post(
  '/attribute.update.json',
  describeRoute({
    description: 'Update attribute data',
    operationId: 'AttributeUpdate',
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
    tags: ['attribute'],
  }),
  validator(
    'query',
    type({ id: 'string', name: 'string', 'store_id?': 'string', 'lang_id?': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
