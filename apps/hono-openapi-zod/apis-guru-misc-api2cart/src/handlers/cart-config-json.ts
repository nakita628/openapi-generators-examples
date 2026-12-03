import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartConfigJsonHandler = new Hono().get(
  '/cart.config.json',
  describeRoute({
    description: 'Get list of cart configs',
    operationId: 'CartConfig',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z
                  .object({
                    db_prefix: z.string().exactOptional(),
                    store_name: z.string().exactOptional(),
                    store_url: z.string().exactOptional(),
                  })
                  .exactOptional(),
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
  validator(
    'query',
    z.object({
      params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
