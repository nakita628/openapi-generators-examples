import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const categoryImageDeleteJsonHandler = new Hono().delete(
  '/category.image.delete.json',
  describeRoute({
    description: 'Delete image',
    operationId: 'CategoryImageDelete',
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
    tags: ['category'],
  }),
  validator(
    'query',
    v.object({ category_id: v.string(), image_id: v.string(), store_id: v.optional(v.string()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
