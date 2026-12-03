import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  describeRoute({
    summary: 'Search for a term',
    tags: ['Search'],
    operationId: 'search',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                posts: z.array(z.any()),
                users: z.array(z.any()),
                categories: z.array(z.any()),
                tags: z.array(z.object({ id: z.int(), name: z.string(), slug: z.string() })),
                groups: z.array(z.any()),
                grouped_search_result: z.strictObject({
                  more_posts: z.string().nullable(),
                  more_users: z.string().nullable(),
                  more_categories: z.string().nullable(),
                  term: z.string(),
                  search_log_id: z.int(),
                  more_full_page_results: z.string().nullable(),
                  can_create_topic: z.boolean(),
                  error: z.string().nullable(),
                  extra: z
                    .object({ categories: z.array(z.any()).nullable().exactOptional() })
                    .exactOptional(),
                  post_ids: z.array(z.any()),
                  user_ids: z.array(z.any()),
                  category_ids: z.array(z.any()),
                  tag_ids: z.array(z.any()),
                  group_ids: z.array(z.any()),
                }),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({
      q: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
