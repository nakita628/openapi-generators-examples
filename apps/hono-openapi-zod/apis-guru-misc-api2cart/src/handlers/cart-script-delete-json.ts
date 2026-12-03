import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartScriptDeleteJsonHandler = new Hono().delete(
  '/cart.script.delete.json',
  describeRoute({
    description: 'Remove script from the storefront',
    operationId: 'CartScriptDelete',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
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
  validator('query', z.object({ id: z.string(), store_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
