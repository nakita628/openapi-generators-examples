import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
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
    tags: ['attribute'],
  }),
  validator(
    'query',
    z.object({
      id: z.string(),
      name: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
