import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                posts: 'unknown[]',
                users: 'unknown[]',
                categories: 'unknown[]',
                tags: type(type({ id: 'number.integer', name: 'string', slug: 'string' })).array(),
                groups: 'unknown[]',
                grouped_search_result: type({
                  more_posts: 'string | null',
                  more_users: 'string | null',
                  more_categories: 'string | null',
                  term: 'string',
                  search_log_id: 'number.integer',
                  more_full_page_results: 'string | null',
                  can_create_topic: 'boolean',
                  error: 'string | null',
                  'extra?': type({ 'categories?': 'unknown[] | null' }),
                  post_ids: 'unknown[]',
                  user_ids: 'unknown[]',
                  category_ids: 'unknown[]',
                  tag_ids: 'unknown[]',
                  group_ids: 'unknown[]',
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
            ),
          },
        },
      },
    },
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
