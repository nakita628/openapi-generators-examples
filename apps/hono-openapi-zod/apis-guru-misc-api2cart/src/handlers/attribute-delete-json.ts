import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ store_id: z.string().exactOptional(), id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
