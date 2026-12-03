import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const topJsonHandler = new Hono().get(
  '/top.json',
  describeRoute({
    operationId: 'listTopTopics',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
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
                      'archetype?': 'string',
                      'archived?': 'boolean',
                      'bookmarked?': 'boolean',
                      'bumped?': 'boolean',
                      'bumped_at?': 'string',
                      'category_id?': 'number.integer',
                      'closed?': 'boolean',
                      'created_at?': 'string',
                      'fancy_title?': 'string',
                      'featured_link?': 'string | null',
                      'has_summary?': 'boolean',
                      'highest_post_number?': 'number.integer',
                      'id?': 'number.integer',
                      'image_url?': 'string | null',
                      'last_posted_at?': 'string',
                      'last_poster_username?': 'string',
                      'last_read_post_number?': 'number.integer',
                      'like_count?': 'number.integer',
                      'liked?': 'boolean',
                      'notification_level?': 'number.integer',
                      'op_like_count?': 'number.integer',
                      'pinned?': 'boolean',
                      'pinned_globally?': 'boolean',
                      'posters?': type(
                        type({
                          'description?': 'string',
                          'extras?': 'string | null',
                          'primary_group_id?': 'string | null',
                          'user_id?': 'number.integer',
                        }),
                      ).array(),
                      'posts_count?': 'number.integer',
                      'reply_count?': 'number.integer',
                      'slug?': 'string',
                      'title?': 'string',
                      'unpinned?': 'boolean',
                      'unread_posts?': 'number.integer',
                      'unseen?': 'boolean',
                      'views?': 'number.integer',
                      'visible?': 'boolean',
                    }),
                  ).array(),
                }),
                'users?': type(
                  type({
                    'avatar_template?': 'string',
                    'id?': 'number.integer',
                    'name?': 'string',
                    'username?': 'string',
                  }),
                ).array(),
              }),
            ),
          },
        },
        description: 'response',
      },
    },
    summary: 'Get the top topics filtered by period',
    tags: ['Topics'],
  }),
  validator('query', type({ 'period?': 'string' })),
  validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
