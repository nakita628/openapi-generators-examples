import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.looseObject({
                id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the post')),
                name: v.pipe(v.string(), v.description('The name of the post author')),
                username: v.pipe(v.string(), v.description('The username of the post author')),
                avatar_template: v.pipe(
                  v.string(),
                  v.description("Template for the author's avatar URL"),
                ),
                created_at: v.pipe(v.string(), v.description('When the post was created')),
                cooked: v.pipe(v.string(), v.description('The HTML content of the post')),
                post_number: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The post number within the topic'),
                ),
                post_type: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The type of post'),
                ),
                posts_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total posts count for the user'),
                ),
                updated_at: v.pipe(v.string(), v.description('When the post was last updated')),
                reply_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of replies to this post'),
                ),
                reply_to_post_number: v.pipe(
                  v.nullable(v.string()),
                  v.description('Post number this post is replying to'),
                ),
                quote_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of times this post has been quoted'),
                ),
                incoming_link_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of incoming links to this post'),
                ),
                reads: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of reads')),
                readers_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of readers'),
                ),
                score: v.pipe(v.number(), v.description('Post score')),
                yours: v.pipe(
                  v.boolean(),
                  v.description('Whether this post belongs to the current user'),
                ),
                topic_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ID of the topic this post belongs to'),
                ),
                topic_slug: v.pipe(
                  v.string(),
                  v.description('Slug of the topic this post belongs to'),
                ),
                display_username: v.pipe(
                  v.string(),
                  v.description('Display username of the post author'),
                ),
                primary_group_name: v.pipe(
                  v.nullable(v.string()),
                  v.description('Primary group name of the author'),
                ),
                flair_name: v.pipe(
                  v.nullable(v.string()),
                  v.description('Flair name of the author'),
                ),
                flair_url: v.pipe(v.nullable(v.string()), v.description('Flair URL of the author')),
                flair_bg_color: v.pipe(
                  v.nullable(v.string()),
                  v.description('Flair background color of the author'),
                ),
                flair_color: v.pipe(
                  v.nullable(v.string()),
                  v.description('Flair color of the author'),
                ),
                flair_group_id: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Flair group ID of the author'),
                ),
                badges_granted: v.pipe(
                  v.array(v.any()),
                  v.description('Badges granted to the user'),
                ),
                version: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Version number of the post'),
                ),
                can_edit: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can edit this post'),
                ),
                can_delete: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can delete this post'),
                ),
                can_recover: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can recover this post'),
                ),
                can_see_hidden_post: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can see hidden posts'),
                ),
                can_wiki: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can wiki this post'),
                ),
                user_title: v.pipe(
                  v.nullable(v.string()),
                  v.description('Title of the post author'),
                ),
                bookmarked: v.pipe(
                  v.boolean(),
                  v.description('Whether the post is bookmarked by the current user'),
                ),
                actions_summary: v.pipe(
                  v.array(
                    v.partial(
                      v.looseObject({
                        id: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('ID of the action type (e.g., 2 for like)'),
                        ),
                        count: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of times this action has been performed'),
                        ),
                        acted: v.pipe(
                          v.boolean(),
                          v.description('Whether the current user has performed this\naction'),
                        ),
                        can_undo: v.pipe(
                          v.boolean(),
                          v.description('Whether the current user can undo this action'),
                        ),
                        can_act: v.pipe(
                          v.boolean(),
                          v.description('Whether the current user can perform this action'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Summary of actions performed on this post'),
                ),
                moderator: v.pipe(
                  v.boolean(),
                  v.description('Whether the post author is a moderator'),
                ),
                admin: v.pipe(v.boolean(), v.description('Whether the post author is an admin')),
                staff: v.pipe(v.boolean(), v.description('Whether the post author is staff')),
                user_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('ID of the post author'),
                ),
                hidden: v.pipe(v.boolean(), v.description('Whether the post is hidden')),
                trust_level: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Trust level of the post author'),
                ),
                deleted_at: v.pipe(
                  v.nullable(v.string()),
                  v.description('When the post was deleted'),
                ),
                user_deleted: v.pipe(
                  v.boolean(),
                  v.description('Whether the post was deleted by the user'),
                ),
                edit_reason: v.pipe(
                  v.nullable(v.string()),
                  v.description('Reason for the last edit'),
                ),
                can_view_edit_history: v.pipe(
                  v.boolean(),
                  v.description('Whether the current user can view edit history'),
                ),
                wiki: v.pipe(v.boolean(), v.description('Whether this is a wiki post')),
                reviewable_id: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('ID of the reviewable if this post is under review'),
                ),
                reviewable_score_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of reviewable scores'),
                ),
                reviewable_score_pending_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of pending reviewable scores'),
                ),
                post_url: v.pipe(v.string(), v.description('URL of the post')),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  validator(
    'json',
    v.strictObject({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the post to perform the action on'),
      ),
      post_action_type_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the post action type (e.g., 2 for like)'),
      ),
      flag_topic: v.optional(
        v.pipe(v.boolean(), v.description('Whether to flag the entire topic')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
