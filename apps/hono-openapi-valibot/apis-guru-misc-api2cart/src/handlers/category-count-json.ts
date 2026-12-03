import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const categoryCountJsonHandler = new Hono().get(
  '/category.count.json',
  describeRoute({
    description: 'Count categories in store.',
    operationId: 'CategoryCount',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  result: v.partial(
                    v.object({ categories_count: v.pipe(v.number(), v.integer()) }),
                  ),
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
      parent_id: v.optional(v.string()),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      avail: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
