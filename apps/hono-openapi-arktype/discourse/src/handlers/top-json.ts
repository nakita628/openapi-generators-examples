import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const topJsonHandler = new Hono().get(
  '/top.json',
  describeRoute({
    summary: 'Get the top topics filtered by period',
    tags: ['Topics'],
    operationId: 'listTopTopics',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'users?': type(
                  type({
                    'id?': 'number.integer',
                    'username?': 'string',
                    'name?': 'string',
                    'avatar_template?': 'string',
                  }),
                ).array(),
                'primary_groups?': 'unknown[]',
                'topic_list?': type({
                  'can_create_topic?': 'boolean',
                  'draft?': 'string | null',
                  'draft_key?': 'string',
                  'draft_sequence?': 'number.integer',
                  'for_period?': 'string',
                  'per_page?': 'number.integer',
                  'topics?': type(
                    type({
                      'id?': 'number.integer',
                      'title?': 'string',
                      'fancy_title?': 'string',
                      'slug?': 'string',
                      'posts_count?': 'number.integer',
                      'reply_count?': 'number.integer',
                      'highest_post_number?': 'number.integer',
                      'image_url?': 'string | null',
                      'created_at?': 'string',
                      'last_posted_at?': 'string',
                      'bumped?': 'boolean',
                      'bumped_at?': 'string',
                      'archetype?': 'string',
                      'unseen?': 'boolean',
                      'last_read_post_number?': 'number.integer',
                      'unread_posts?': 'number.integer',
                      'pinned?': 'boolean',
                      'unpinned?': 'boolean',
                      'visible?': 'boolean',
                      'closed?': 'boolean',
                      'archived?': 'boolean',
                      'notification_level?': 'number.integer',
                      'bookmarked?': 'boolean',
                      'liked?': 'boolean',
                      'views?': 'number.integer',
                      'like_count?': 'number.integer',
                      'has_summary?': 'boolean',
                      'last_poster_username?': 'string',
                      'category_id?': 'number.integer',
                      'op_like_count?': 'number.integer',
                      'pinned_globally?': 'boolean',
                      'featured_link?': 'string | null',
                      'posters?': type(
                        type({
                          'extras?': 'string | null',
                          'description?': 'string',
                          'user_id?': 'number.integer',
                          'primary_group_id?': 'number.integer | null',
                        }),
                      ).array(),
                    }),
                  ).array(),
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
    type({
      'period?': 'string',
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
