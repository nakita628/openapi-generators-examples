import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  describeRoute({
    summary: 'Like a post and other actions',
    tags: ['Posts'],
    operationId: 'performPostAction',
    responses: {
      '200': {
        description: 'post updated',
        content: {
          'application/json': {
            schema: resolver(
              type({
                id: type('number.integer').describe('The ID of the post'),
                name: type('string').describe('The name of the post author'),
                username: type('string').describe('The username of the post author'),
                avatar_template: type('string').describe("Template for the author's avatar URL"),
                created_at: type('string').describe('When the post was created'),
                cooked: type('string').describe('The HTML content of the post'),
                post_number: type('number.integer').describe('The post number within the topic'),
                post_type: type('number.integer').describe('The type of post'),
                posts_count: type('number.integer').describe('Total posts count for the user'),
                updated_at: type('string').describe('When the post was last updated'),
                reply_count: type('number.integer').describe('Number of replies to this post'),
                reply_to_post_number: type('string | null').describe(
                  'Post number this post is replying to',
                ),
                quote_count: type('number.integer').describe(
                  'Number of times this post has been quoted',
                ),
                incoming_link_count: type('number.integer').describe(
                  'Number of incoming links to this post',
                ),
                reads: type('number.integer').describe('Number of reads'),
                readers_count: type('number.integer').describe('Number of readers'),
                score: type('number').describe('Post score'),
                yours: type('boolean').describe('Whether this post belongs to the current user'),
                topic_id: type('number.integer').describe('ID of the topic this post belongs to'),
                topic_slug: type('string').describe('Slug of the topic this post belongs to'),
                display_username: type('string').describe('Display username of the post author'),
                primary_group_name: type('string | null').describe(
                  'Primary group name of the author',
                ),
                flair_name: type('string | null').describe('Flair name of the author'),
                flair_url: type('string | null').describe('Flair URL of the author'),
                flair_bg_color: type('string | null').describe(
                  'Flair background color of the author',
                ),
                flair_color: type('string | null').describe('Flair color of the author'),
                flair_group_id: type('number.integer | null').describe(
                  'Flair group ID of the author',
                ),
                badges_granted: type('unknown[]').describe('Badges granted to the user'),
                version: type('number.integer').describe('Version number of the post'),
                can_edit: type('boolean').describe('Whether the current user can edit this post'),
                can_delete: type('boolean').describe(
                  'Whether the current user can delete this post',
                ),
                can_recover: type('boolean').describe(
                  'Whether the current user can recover this post',
                ),
                can_see_hidden_post: type('boolean').describe(
                  'Whether the current user can see hidden posts',
                ),
                can_wiki: type('boolean').describe('Whether the current user can wiki this post'),
                user_title: type('string | null').describe('Title of the post author'),
                bookmarked: type('boolean').describe(
                  'Whether the post is bookmarked by the current user',
                ),
                actions_summary: type(
                  type({
                    'id?': type('number.integer').describe(
                      'ID of the action type (e.g., 2 for like)',
                    ),
                    'count?': type('number.integer').describe(
                      'Number of times this action has been performed',
                    ),
                    'acted?': type('boolean').describe(
                      'Whether the current user has performed this\naction',
                    ),
                    'can_undo?': type('boolean').describe(
                      'Whether the current user can undo this action',
                    ),
                    'can_act?': type('boolean').describe(
                      'Whether the current user can perform this action',
                    ),
                    '+': 'delete',
                  }),
                )
                  .array()
                  .describe('Summary of actions performed on this post'),
                moderator: type('boolean').describe('Whether the post author is a moderator'),
                admin: type('boolean').describe('Whether the post author is an admin'),
                staff: type('boolean').describe('Whether the post author is staff'),
                user_id: type('number.integer').describe('ID of the post author'),
                hidden: type('boolean').describe('Whether the post is hidden'),
                trust_level: type('number.integer').describe('Trust level of the post author'),
                deleted_at: type('string | null').describe('When the post was deleted'),
                user_deleted: type('boolean').describe('Whether the post was deleted by the user'),
                edit_reason: type('string | null').describe('Reason for the last edit'),
                can_view_edit_history: type('boolean').describe(
                  'Whether the current user can view edit history',
                ),
                wiki: type('boolean').describe('Whether this is a wiki post'),
                reviewable_id: type('number.integer | null').describe(
                  'ID of the reviewable if this post is under review',
                ),
                reviewable_score_count: type('number.integer').describe(
                  'Number of reviewable scores',
                ),
                reviewable_score_pending_count: type('number.integer').describe(
                  'Number of pending reviewable scores',
                ),
                post_url: type('string').describe('URL of the post'),
                '+': 'delete',
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
  validator(
    'json',
    type({
      id: type('number.integer').describe('The ID of the post to perform the action on'),
      post_action_type_id: type('number.integer').describe(
        'The ID of the post action type (e.g., 2 for like)',
      ),
      'flag_topic?': type('boolean').describe('Whether to flag the entire topic'),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
