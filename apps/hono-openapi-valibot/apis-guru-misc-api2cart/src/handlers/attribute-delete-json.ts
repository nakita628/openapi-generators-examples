import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  result: v.partial(v.object({ deleted: v.string() })),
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
  validator('query', v.object({ store_id: v.optional(v.string()), id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
