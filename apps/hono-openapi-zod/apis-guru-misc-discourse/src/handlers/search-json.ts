import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  describeRoute({
    operationId: 'search',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                categories: z.array(z.any()),
                grouped_search_result: z.strictObject({
                  can_create_topic: z.boolean(),
                  category_ids: z.array(z.any()),
                  error: z.string().nullable(),
                  group_ids: z.array(z.any()),
                  more_categories: z.string().nullable(),
                  more_full_page_results: z.string().nullable(),
                  more_posts: z.string().nullable(),
                  more_users: z.string().nullable(),
                  post_ids: z.array(z.any()),
                  search_log_id: z.int(),
                  tag_ids: z.array(z.any()),
                  term: z.string(),
                  user_ids: z.array(z.any()),
                }),
                groups: z.array(z.any()),
                posts: z.array(z.any()),
                tags: z.array(z.any()),
                users: z.array(z.any()),
              }),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Search for a term',
    tags: ['Search'],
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
