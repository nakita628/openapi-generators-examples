import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ deleted: v.boolean() })),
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
  validator('query', v.object({ id: v.string(), store_id: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
