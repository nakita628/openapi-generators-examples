import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cartMetaDataUnsetJsonHandler = new Hono().delete(
  '/cart.meta_data.unset.json',
  describeRoute({
    description: 'Unset meta data for a specific entity',
    operationId: 'CartMetaDataUnset',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'status?': 'boolean' }),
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
      entity_id: 'string',
      'entity?': 'string',
      'store_id?': 'string',
      key: 'string',
      id: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
