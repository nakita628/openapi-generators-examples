import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ cache_cleared: v.string() })),
                  return_code: v.pipe(v.number(), v.integer()),
                  return_message: v.string(),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [], store_key: [] }],
    tags: ['cart'],
  }),
  validator('query', v.object({ cache_type: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
