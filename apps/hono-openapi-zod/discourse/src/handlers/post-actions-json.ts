import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.looseObject({
                id: z.int().meta({ description: 'The ID of the post' }),
                name: z.string().meta({ description: 'The name of the post author' }),
                username: z.string().meta({ description: 'The username of the post author' }),
                avatar_template: z
                  .string()
                  .meta({ description: "Template for the author's avatar URL" }),
                created_at: z.string().meta({ description: 'When the post was created' }),
                cooked: z.string().meta({ description: 'The HTML content of the post' }),
                post_number: z.int().meta({ description: 'The post number within the topic' }),
                post_type: z.int().meta({ description: 'The type of post' }),
                posts_count: z.int().meta({ description: 'Total posts count for the user' }),
                updated_at: z.string().meta({ description: 'When the post was last updated' }),
                reply_count: z.int().meta({ description: 'Number of replies to this post' }),
                reply_to_post_number: z
                  .string()
                  .nullable()
                  .meta({ description: 'Post number this post is replying to' }),
                quote_count: z
                  .int()
                  .meta({ description: 'Number of times this post has been quoted' }),
                incoming_link_count: z
                  .int()
                  .meta({ description: 'Number of incoming links to this post' }),
                reads: z.int().meta({ description: 'Number of reads' }),
                readers_count: z.int().meta({ description: 'Number of readers' }),
                score: z.number().meta({ description: 'Post score' }),
                yours: z
                  .boolean()
                  .meta({ description: 'Whether this post belongs to the current user' }),
                topic_id: z.int().meta({ description: 'ID of the topic this post belongs to' }),
                topic_slug: z
                  .string()
                  .meta({ description: 'Slug of the topic this post belongs to' }),
                display_username: z
                  .string()
                  .meta({ description: 'Display username of the post author' }),
                primary_group_name: z
                  .string()
                  .nullable()
                  .meta({ description: 'Primary group name of the author' }),
                flair_name: z.string().nullable().meta({ description: 'Flair name of the author' }),
                flair_url: z.string().nullable().meta({ description: 'Flair URL of the author' }),
                flair_bg_color: z
                  .string()
                  .nullable()
                  .meta({ description: 'Flair background color of the author' }),
                flair_color: z
                  .string()
                  .nullable()
                  .meta({ description: 'Flair color of the author' }),
                flair_group_id: z
                  .int()
                  .nullable()
                  .meta({ description: 'Flair group ID of the author' }),
                badges_granted: z
                  .array(z.any())
                  .meta({ description: 'Badges granted to the user' }),
                version: z.int().meta({ description: 'Version number of the post' }),
                can_edit: z
                  .boolean()
                  .meta({ description: 'Whether the current user can edit this post' }),
                can_delete: z
                  .boolean()
                  .meta({ description: 'Whether the current user can delete this post' }),
                can_recover: z
                  .boolean()
                  .meta({ description: 'Whether the current user can recover this post' }),
                can_see_hidden_post: z
                  .boolean()
                  .meta({ description: 'Whether the current user can see hidden posts' }),
                can_wiki: z
                  .boolean()
                  .meta({ description: 'Whether the current user can wiki this post' }),
                user_title: z.string().nullable().meta({ description: 'Title of the post author' }),
                bookmarked: z
                  .boolean()
                  .meta({ description: 'Whether the post is bookmarked by the current user' }),
                actions_summary: z
                  .array(
                    z.looseObject({
                      id: z
                        .int()
                        .meta({ description: 'ID of the action type (e.g., 2 for like)' })
                        .exactOptional(),
                      count: z
                        .int()
                        .meta({ description: 'Number of times this action has been performed' })
                        .exactOptional(),
                      acted: z
                        .boolean()
                        .meta({
                          description: 'Whether the current user has performed this\naction',
                        })
                        .exactOptional(),
                      can_undo: z
                        .boolean()
                        .meta({ description: 'Whether the current user can undo this action' })
                        .exactOptional(),
                      can_act: z
                        .boolean()
                        .meta({ description: 'Whether the current user can perform this action' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Summary of actions performed on this post' }),
                moderator: z
                  .boolean()
                  .meta({ description: 'Whether the post author is a moderator' }),
                admin: z.boolean().meta({ description: 'Whether the post author is an admin' }),
                staff: z.boolean().meta({ description: 'Whether the post author is staff' }),
                user_id: z.int().meta({ description: 'ID of the post author' }),
                hidden: z.boolean().meta({ description: 'Whether the post is hidden' }),
                trust_level: z.int().meta({ description: 'Trust level of the post author' }),
                deleted_at: z
                  .string()
                  .nullable()
                  .meta({ description: 'When the post was deleted' }),
                user_deleted: z
                  .boolean()
                  .meta({ description: 'Whether the post was deleted by the user' }),
                edit_reason: z
                  .string()
                  .nullable()
                  .meta({ description: 'Reason for the last edit' }),
                can_view_edit_history: z
                  .boolean()
                  .meta({ description: 'Whether the current user can view edit history' }),
                wiki: z.boolean().meta({ description: 'Whether this is a wiki post' }),
                reviewable_id: z
                  .int()
                  .nullable()
                  .meta({ description: 'ID of the reviewable if this post is under review' }),
                reviewable_score_count: z
                  .int()
                  .meta({ description: 'Number of reviewable scores' }),
                reviewable_score_pending_count: z
                  .int()
                  .meta({ description: 'Number of pending reviewable scores' }),
                post_url: z.string().meta({ description: 'URL of the post' }),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  validator(
    'json',
    z.strictObject({
      id: z.int().meta({ description: 'The ID of the post to perform the action on' }),
      post_action_type_id: z
        .int()
        .meta({ description: 'The ID of the post action type (e.g., 2 for like)' }),
      flag_topic: z
        .boolean()
        .meta({ description: 'Whether to flag the entire topic' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
