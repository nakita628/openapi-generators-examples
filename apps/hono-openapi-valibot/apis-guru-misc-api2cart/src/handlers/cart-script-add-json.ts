import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ script_id: v.string() })),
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
  validator(
    'query',
    v.object({
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      html: v.optional(v.string()),
      src: v.optional(v.string()),
      load_method: v.optional(v.string()),
      scope: v.optional(v.string(), 'storefront'),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
