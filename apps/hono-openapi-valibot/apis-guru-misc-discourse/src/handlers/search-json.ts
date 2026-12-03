import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  describeRoute({
    operationId: 'search',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                categories: v.array(v.any()),
                grouped_search_result: v.strictObject({
                  can_create_topic: v.boolean(),
                  category_ids: v.array(v.any()),
                  error: v.nullable(v.string()),
                  group_ids: v.array(v.any()),
                  more_categories: v.nullable(v.string()),
                  more_full_page_results: v.nullable(v.string()),
                  more_posts: v.nullable(v.string()),
                  more_users: v.nullable(v.string()),
                  post_ids: v.array(v.any()),
                  search_log_id: v.pipe(v.number(), v.integer()),
                  tag_ids: v.array(v.any()),
                  term: v.string(),
                  user_ids: v.array(v.any()),
                }),
                groups: v.array(v.any()),
                posts: v.array(v.any()),
                tags: v.array(v.any()),
                users: v.array(v.any()),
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
