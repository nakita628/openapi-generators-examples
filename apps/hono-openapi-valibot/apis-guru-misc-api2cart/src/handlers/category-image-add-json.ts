import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const categoryImageAddJsonHandler = new Hono().post(
  '/category.image.add.json',
  describeRoute({
    description: 'Add image to category',
    operationId: 'CategoryImageAdd',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(v.object({ image_path: v.string() })),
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
    v.object({
      category_id: v.string(),
      image_name: v.string(),
      url: v.string(),
      label: v.optional(v.string()),
      mime: v.optional(v.string()),
      type: v.picklist(['base', 'thumbnail']),
      position: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
