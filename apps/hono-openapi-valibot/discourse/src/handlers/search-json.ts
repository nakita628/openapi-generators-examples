import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.strictObject({
                posts: v.array(v.any()),
                users: v.array(v.any()),
                categories: v.array(v.any()),
                tags: v.array(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    name: v.string(),
                    slug: v.string(),
                  }),
                ),
                groups: v.array(v.any()),
                grouped_search_result: v.strictObject({
                  more_posts: v.nullable(v.string()),
                  more_users: v.nullable(v.string()),
                  more_categories: v.nullable(v.string()),
                  term: v.string(),
                  search_log_id: v.pipe(v.number(), v.integer()),
                  more_full_page_results: v.nullable(v.string()),
                  can_create_topic: v.boolean(),
                  error: v.nullable(v.string()),
                  extra: v.optional(
                    v.partial(v.object({ categories: v.nullable(v.array(v.any())) })),
                  ),
                  post_ids: v.array(v.any()),
                  user_ids: v.array(v.any()),
                  category_ids: v.array(v.any()),
                  tag_ids: v.array(v.any()),
                  group_ids: v.array(v.any()),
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
    v.partial(
      v.object({
        q: v.string(),
        page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
