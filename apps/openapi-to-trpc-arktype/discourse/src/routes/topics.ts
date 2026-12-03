import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopicsPrivateMessagesUsernameJson: t.procedure
    .input(type({ username: 'string' }))
    .output(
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
              'unpinned?': 'string | null',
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
              'category_id?': 'string | null',
              'pinned_globally?': 'boolean',
              'featured_link?': 'string | null',
              'allowed_user_count?': 'number.integer',
              'posters?': type(
                type({
                  'extras?': 'string',
                  'description?': 'string',
                  'user_id?': 'number.integer',
                  'primary_group_id?': 'number.integer | null',
                }),
              ).array(),
              'participants?': type(
                type({
                  'extras?': 'string',
                  'description?': 'string | null',
                  'user_id?': 'number.integer',
                  'primary_group_id?': 'number.integer | null',
                }),
              ).array(),
            }),
          ).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTopicsPrivateMessagesSentUsernameJson: t.procedure
    .input(type({ username: 'string' }))
    .output(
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
              'views?': 'number.integer',
              'like_count?': 'number.integer',
              'has_summary?': 'boolean',
              'last_poster_username?': 'string',
              'category_id?': 'string | null',
              'pinned_globally?': 'boolean',
              'featured_link?': 'string | null',
              'allowed_user_count?': 'number.integer',
              'posters?': type(
                type({
                  'extras?': 'string',
                  'description?': 'string',
                  'user_id?': 'number.integer',
                  'primary_group_id?': 'number.integer | null',
                }),
              ).array(),
              'participants?': 'unknown[]',
            }),
          ).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
