import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  describeRoute({
    operationId: 'listLatestTopics',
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
                      'image_url?': 'string',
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
                          'extras?': 'string',
                          'primary_group_id?': 'string | null',
                          'user_id?': 'number.integer',
                        }),
                      ).array(),
                      'posts_count?': 'number.integer',
                      'reply_count?': 'number.integer',
                      'slug?': 'string',
                      'title?': 'string',
                      'unpinned?': 'string | null',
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
                    'name?': 'string | null',
                    'username?': 'string',
                  }),
                ).array(),
              }),
            ),
          },
        },
        description: 'topic updated',
      },
    },
    summary: 'Get the latest topics',
    tags: ['Topics'],
  }),
  validator('query', type({ 'order?': 'string', 'ascending?': 'string' })),
  validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
