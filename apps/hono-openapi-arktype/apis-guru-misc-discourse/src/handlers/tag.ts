import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  describeRoute({
    operationId: 'getTag',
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
                  'tags?': type(
                    type({
                      'id?': 'number.integer',
                      'name?': 'string',
                      'staff?': 'boolean',
                      'topic_count?': 'number.integer',
                    }),
                  ).array(),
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
                      'tags?': 'unknown[]',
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
        description: 'notifications',
      },
    },
    summary: 'Get a specific tag',
    tags: ['Tags'],
  }),
  validator('param', type({ name: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
