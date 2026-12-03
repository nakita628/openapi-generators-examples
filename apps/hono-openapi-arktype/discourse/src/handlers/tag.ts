import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  describeRoute({
    summary: 'Get a specific tag',
    tags: ['Tags'],
    operationId: 'getTag',
    responses: {
      '200': {
        description: 'notifications',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'users?': type(
                  type({
                    'id?': 'number.integer',
                    'username?': 'string',
                    'name?': 'string | null',
                    'avatar_template?': 'string',
                  }),
                ).array(),
                'primary_groups?': 'unknown[]',
                'topic_list?': type({
                  'can_create_topic?': 'boolean',
                  'draft?': 'string | null',
                  'draft_key?': 'string',
                  'draft_sequence?': 'number.integer',
                  'per_page?': 'number.integer',
                  'tags?': type(
                    type({
                      'id?': 'number.integer',
                      'name?': 'string',
                      'topic_count?': 'number.integer',
                      'staff?': 'boolean',
                    }),
                  ).array(),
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
                      'unpinned?': 'string | null',
                      'visible?': 'boolean',
                      'closed?': 'boolean',
                      'archived?': 'boolean',
                      'notification_level?': 'number.integer',
                      'bookmarked?': 'boolean',
                      'liked?': 'boolean',
                      'tags?': 'unknown[]',
                      'views?': 'number.integer',
                      'like_count?': 'number.integer',
                      'has_summary?': 'boolean',
                      'last_poster_username?': 'string',
                      'category_id?': 'number.integer',
                      'pinned_globally?': 'boolean',
                      'featured_link?': 'string | null',
                      'posters?': type(
                        type({
                          'extras?': 'string',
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
  validator('param', type({ name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
