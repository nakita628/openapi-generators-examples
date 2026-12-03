import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  id: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The ID of the post',
                  }),
                  name: Schema.String.annotate({ description: 'The name of the post author' }),
                  username: Schema.String.annotate({
                    description: 'The username of the post author',
                  }),
                  avatar_template: Schema.String.annotate({
                    description: "Template for the author's avatar URL",
                  }),
                  created_at: Schema.String.annotate({ description: 'When the post was created' }),
                  cooked: Schema.String.annotate({ description: 'The HTML content of the post' }),
                  post_number: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The post number within the topic',
                  }),
                  post_type: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The type of post',
                  }),
                  posts_count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total posts count for the user',
                  }),
                  updated_at: Schema.String.annotate({
                    description: 'When the post was last updated',
                  }),
                  reply_count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of replies to this post',
                  }),
                  reply_to_post_number: Schema.NullOr(Schema.String).annotate({
                    description: 'Post number this post is replying to',
                  }),
                  quote_count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of times this post has been quoted',
                  }),
                  incoming_link_count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of incoming links to this post',
                  }),
                  reads: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of reads',
                  }),
                  readers_count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of readers',
                  }),
                  score: Schema.Number.annotate({ description: 'Post score' }),
                  yours: Schema.Boolean.annotate({
                    description: 'Whether this post belongs to the current user',
                  }),
                  topic_id: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'ID of the topic this post belongs to',
                  }),
                  topic_slug: Schema.String.annotate({
                    description: 'Slug of the topic this post belongs to',
                  }),
                  display_username: Schema.String.annotate({
                    description: 'Display username of the post author',
                  }),
                  primary_group_name: Schema.NullOr(Schema.String).annotate({
                    description: 'Primary group name of the author',
                  }),
                  flair_name: Schema.NullOr(Schema.String).annotate({
                    description: 'Flair name of the author',
                  }),
                  flair_url: Schema.NullOr(Schema.String).annotate({
                    description: 'Flair URL of the author',
                  }),
                  flair_bg_color: Schema.NullOr(Schema.String).annotate({
                    description: 'Flair background color of the author',
                  }),
                  flair_color: Schema.NullOr(Schema.String).annotate({
                    description: 'Flair color of the author',
                  }),
                  flair_group_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'Flair group ID of the author',
                  }),
                  badges_granted: Schema.Array(Schema.Unknown).annotate({
                    description: 'Badges granted to the user',
                  }),
                  version: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Version number of the post',
                  }),
                  can_edit: Schema.Boolean.annotate({
                    description: 'Whether the current user can edit this post',
                  }),
                  can_delete: Schema.Boolean.annotate({
                    description: 'Whether the current user can delete this post',
                  }),
                  can_recover: Schema.Boolean.annotate({
                    description: 'Whether the current user can recover this post',
                  }),
                  can_see_hidden_post: Schema.Boolean.annotate({
                    description: 'Whether the current user can see hidden posts',
                  }),
                  can_wiki: Schema.Boolean.annotate({
                    description: 'Whether the current user can wiki this post',
                  }),
                  user_title: Schema.NullOr(Schema.String).annotate({
                    description: 'Title of the post author',
                  }),
                  bookmarked: Schema.Boolean.annotate({
                    description: 'Whether the post is bookmarked by the current user',
                  }),
                  actions_summary: Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'ID of the action type (e.g., 2 for like)',
                        }),
                      ),
                      count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of times this action has been performed',
                        }),
                      ),
                      acted: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether the current user has performed this\naction',
                        }),
                      ),
                      can_undo: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether the current user can undo this action',
                        }),
                      ),
                      can_act: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether the current user can perform this action',
                        }),
                      ),
                    }),
                  ).annotate({ description: 'Summary of actions performed on this post' }),
                  moderator: Schema.Boolean.annotate({
                    description: 'Whether the post author is a moderator',
                  }),
                  admin: Schema.Boolean.annotate({
                    description: 'Whether the post author is an admin',
                  }),
                  staff: Schema.Boolean.annotate({
                    description: 'Whether the post author is staff',
                  }),
                  user_id: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'ID of the post author',
                  }),
                  hidden: Schema.Boolean.annotate({ description: 'Whether the post is hidden' }),
                  trust_level: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Trust level of the post author',
                  }),
                  deleted_at: Schema.NullOr(Schema.String).annotate({
                    description: 'When the post was deleted',
                  }),
                  user_deleted: Schema.Boolean.annotate({
                    description: 'Whether the post was deleted by the user',
                  }),
                  edit_reason: Schema.NullOr(Schema.String).annotate({
                    description: 'Reason for the last edit',
                  }),
                  can_view_edit_history: Schema.Boolean.annotate({
                    description: 'Whether the current user can view edit history',
                  }),
                  wiki: Schema.Boolean.annotate({ description: 'Whether this is a wiki post' }),
                  reviewable_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                    description: 'ID of the reviewable if this post is under review',
                  }),
                  reviewable_score_count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of reviewable scores',
                  }),
                  reviewable_score_pending_count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of pending reviewable scores',
                  }),
                  post_url: Schema.String.annotate({ description: 'URL of the post' }),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the post to perform the action on',
          }),
          post_action_type_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the post action type (e.g., 2 for like)',
          }),
          flag_topic: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to flag the entire topic' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['id', 'post_action_type_id', 'flag_topic'].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
