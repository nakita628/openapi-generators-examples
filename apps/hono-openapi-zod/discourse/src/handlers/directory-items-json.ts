import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  describeRoute({
    summary: 'Get a public list of users',
    tags: ['Users'],
    operationId: 'listUsersPublic',
    responses: {
      '200': {
        description: 'directory items response',
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                directory_items: z.array(
                  z.strictObject({
                    id: z.int(),
                    likes_received: z.int(),
                    likes_given: z.int(),
                    topics_entered: z.int(),
                    topic_count: z.int(),
                    post_count: z.int(),
                    posts_read: z.int(),
                    days_visited: z.int(),
                    user: z.strictObject({
                      id: z.int(),
                      username: z.string(),
                      name: z.string().nullable(),
                      avatar_template: z.string(),
                      title: z.string().nullable(),
                    }),
                  }),
                ),
                meta: z.strictObject({
                  last_updated_at: z.string().nullable(),
                  total_rows_directory_items: z.int(),
                  load_more_directory_items: z.string(),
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
      period: z.enum(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
      order: z.enum([
        'likes_received',
        'likes_given',
        'topic_count',
        'post_count',
        'topics_entered',
        'posts_read',
        'days_visited',
      ]),
      asc: z.literal('true').exactOptional(),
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
