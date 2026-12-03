import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z.object({ cache_cleared: z.string().exactOptional() }).exactOptional(),
                return_code: z.int().exactOptional(),
                return_message: z.string().exactOptional(),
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
  validator('query', z.object({ cache_type: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
