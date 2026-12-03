import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  describeRoute({
    operationId: 'listUsersPublic',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                directory_items: type(
                  type({
                    days_visited: 'number.integer',
                    id: 'number.integer',
                    likes_given: 'number.integer',
                    likes_received: 'number.integer',
                    post_count: 'number.integer',
                    posts_read: 'number.integer',
                    topic_count: 'number.integer',
                    topics_entered: 'number.integer',
                    user: type({
                      avatar_template: 'string',
                      id: 'number.integer',
                      name: 'string | null',
                      title: 'string | null',
                      username: 'string',
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                ).array(),
                meta: type({
                  last_updated_at: 'string | null',
                  load_more_directory_items: 'string',
                  total_rows_directory_items: 'number.integer',
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
            ),
          },
        },
        description: 'directory items response',
      },
    },
    summary: 'Get a public list of users',
    tags: ['Users'],
  }),
  validator(
    'query',
    type({
      period: "'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'all'",
      order:
        "'likes_received' | 'likes_given' | 'topic_count' | 'post_count' | 'topics_entered' | 'posts_read' | 'days_visited'",
      'asc?': "'true'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
