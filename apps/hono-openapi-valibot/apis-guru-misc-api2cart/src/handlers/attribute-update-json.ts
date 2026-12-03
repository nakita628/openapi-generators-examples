import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ updated: v.boolean() })),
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
    tags: ['attribute'],
  }),
  validator(
    'query',
    v.object({
      id: v.string(),
      name: v.string(),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
