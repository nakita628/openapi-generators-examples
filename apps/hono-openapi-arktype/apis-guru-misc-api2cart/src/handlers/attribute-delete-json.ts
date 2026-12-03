import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const attributeDeleteJsonHandler = new Hono().delete(
  '/attribute.delete.json',
  describeRoute({
    description: 'Delete attribute from store',
    operationId: 'AttributeDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'deleted?': 'string' }),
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
  validator('query', type({ 'store_id?': 'string', id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
