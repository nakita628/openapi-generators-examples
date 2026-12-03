import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartMetaDataSetJsonHandler = new Hono().post(
  '/cart.meta_data.set.json',
  describeRoute({
    description: 'Set meta data for a specific entity',
    operationId: 'CartMetaDataSet',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ id: z.string().exactOptional() }).exactOptional(),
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
      entity_id: z.string(),
      entity: z.string().default('product').exactOptional(),
      store_id: z.string().exactOptional(),
      key: z.string(),
      value: z.string(),
      namespace: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
