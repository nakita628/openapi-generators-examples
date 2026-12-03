import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const cartClearCacheJsonHandler = new Hono().post(
  '/cart.clear_cache.json',
  describeRoute({
    description: 'Clear cache on store.',
    operationId: 'CartClearCache',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type({ 'cache_cleared?': 'string' }),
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
  validator('query', type({ cache_type: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
