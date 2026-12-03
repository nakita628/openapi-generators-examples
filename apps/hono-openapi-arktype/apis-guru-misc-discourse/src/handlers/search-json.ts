import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  describeRoute({
    operationId: 'search',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                categories: 'unknown[]',
                grouped_search_result: type({
                  can_create_topic: 'boolean',
                  category_ids: 'unknown[]',
                  error: 'string | null',
                  group_ids: 'unknown[]',
                  more_categories: 'string | null',
                  more_full_page_results: 'string | null',
                  more_posts: 'string | null',
                  more_users: 'string | null',
                  post_ids: 'unknown[]',
                  search_log_id: 'number.integer',
                  tag_ids: 'unknown[]',
                  term: 'string',
                  user_ids: 'unknown[]',
                  '+': 'reject',
                }),
                groups: 'unknown[]',
                posts: 'unknown[]',
                tags: 'unknown[]',
                users: 'unknown[]',
                '+': 'reject',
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
    type({
      'q?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
