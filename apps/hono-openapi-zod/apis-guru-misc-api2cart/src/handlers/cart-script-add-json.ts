import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const cartScriptAddJsonHandler = new Hono().post(
  '/cart.script.add.json',
  describeRoute({
    description: 'Add new script to the storefront',
    operationId: 'CartScriptAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                result: z.object({ script_id: z.string().exactOptional() }).exactOptional(),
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
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      html: z.string().exactOptional(),
      src: z.string().exactOptional(),
      load_method: z.string().exactOptional(),
      scope: z.string().default('storefront').exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
