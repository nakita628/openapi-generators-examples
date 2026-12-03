import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  id: Type.Integer({ description: 'The ID of the post' }),
                  name: Type.String({ description: 'The name of the post author' }),
                  username: Type.String({ description: 'The username of the post author' }),
                  avatar_template: Type.String({
                    description: "Template for the author's avatar URL",
                  }),
                  created_at: Type.String({ description: 'When the post was created' }),
                  cooked: Type.String({ description: 'The HTML content of the post' }),
                  post_number: Type.Integer({ description: 'The post number within the topic' }),
                  post_type: Type.Integer({ description: 'The type of post' }),
                  posts_count: Type.Integer({ description: 'Total posts count for the user' }),
                  updated_at: Type.String({ description: 'When the post was last updated' }),
                  reply_count: Type.Integer({ description: 'Number of replies to this post' }),
                  reply_to_post_number: Type.Union([
                    Type.String({ description: 'Post number this post is replying to' }),
                    Type.Null(),
                  ]),
                  quote_count: Type.Integer({
                    description: 'Number of times this post has been quoted',
                  }),
                  incoming_link_count: Type.Integer({
                    description: 'Number of incoming links to this post',
                  }),
                  reads: Type.Integer({ description: 'Number of reads' }),
                  readers_count: Type.Integer({ description: 'Number of readers' }),
                  score: Type.Number({ description: 'Post score' }),
                  yours: Type.Boolean({
                    description: 'Whether this post belongs to the current user',
                  }),
                  topic_id: Type.Integer({ description: 'ID of the topic this post belongs to' }),
                  topic_slug: Type.String({
                    description: 'Slug of the topic this post belongs to',
                  }),
                  display_username: Type.String({
                    description: 'Display username of the post author',
                  }),
                  primary_group_name: Type.Union([
                    Type.String({ description: 'Primary group name of the author' }),
                    Type.Null(),
                  ]),
                  flair_name: Type.Union([
                    Type.String({ description: 'Flair name of the author' }),
                    Type.Null(),
                  ]),
                  flair_url: Type.Union([
                    Type.String({ description: 'Flair URL of the author' }),
                    Type.Null(),
                  ]),
                  flair_bg_color: Type.Union([
                    Type.String({ description: 'Flair background color of the author' }),
                    Type.Null(),
                  ]),
                  flair_color: Type.Union([
                    Type.String({ description: 'Flair color of the author' }),
                    Type.Null(),
                  ]),
                  flair_group_id: Type.Union([
                    Type.Integer({ description: 'Flair group ID of the author' }),
                    Type.Null(),
                  ]),
                  badges_granted: Type.Array(Type.Any(), {
                    description: 'Badges granted to the user',
                  }),
                  version: Type.Integer({ description: 'Version number of the post' }),
                  can_edit: Type.Boolean({
                    description: 'Whether the current user can edit this post',
                  }),
                  can_delete: Type.Boolean({
                    description: 'Whether the current user can delete this post',
                  }),
                  can_recover: Type.Boolean({
                    description: 'Whether the current user can recover this post',
                  }),
                  can_see_hidden_post: Type.Boolean({
                    description: 'Whether the current user can see hidden posts',
                  }),
                  can_wiki: Type.Boolean({
                    description: 'Whether the current user can wiki this post',
                  }),
                  user_title: Type.Union([
                    Type.String({ description: 'Title of the post author' }),
                    Type.Null(),
                  ]),
                  bookmarked: Type.Boolean({
                    description: 'Whether the post is bookmarked by the current user',
                  }),
                  actions_summary: Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.Integer({ description: 'ID of the action type (e.g., 2 for like)' }),
                      ),
                      count: Type.Optional(
                        Type.Integer({
                          description: 'Number of times this action has been performed',
                        }),
                      ),
                      acted: Type.Optional(
                        Type.Boolean({
                          description: 'Whether the current user has performed this\naction',
                        }),
                      ),
                      can_undo: Type.Optional(
                        Type.Boolean({
                          description: 'Whether the current user can undo this action',
                        }),
                      ),
                      can_act: Type.Optional(
                        Type.Boolean({
                          description: 'Whether the current user can perform this action',
                        }),
                      ),
                    }),
                    { description: 'Summary of actions performed on this post' },
                  ),
                  moderator: Type.Boolean({
                    description: 'Whether the post author is a moderator',
                  }),
                  admin: Type.Boolean({ description: 'Whether the post author is an admin' }),
                  staff: Type.Boolean({ description: 'Whether the post author is staff' }),
                  user_id: Type.Integer({ description: 'ID of the post author' }),
                  hidden: Type.Boolean({ description: 'Whether the post is hidden' }),
                  trust_level: Type.Integer({ description: 'Trust level of the post author' }),
                  deleted_at: Type.Union([
                    Type.String({ description: 'When the post was deleted' }),
                    Type.Null(),
                  ]),
                  user_deleted: Type.Boolean({
                    description: 'Whether the post was deleted by the user',
                  }),
                  edit_reason: Type.Union([
                    Type.String({ description: 'Reason for the last edit' }),
                    Type.Null(),
                  ]),
                  can_view_edit_history: Type.Boolean({
                    description: 'Whether the current user can view edit history',
                  }),
                  wiki: Type.Boolean({ description: 'Whether this is a wiki post' }),
                  reviewable_id: Type.Union([
                    Type.Integer({
                      description: 'ID of the reviewable if this post is under review',
                    }),
                    Type.Null(),
                  ]),
                  reviewable_score_count: Type.Integer({
                    description: 'Number of reviewable scores',
                  }),
                  reviewable_score_pending_count: Type.Integer({
                    description: 'Number of pending reviewable scores',
                  }),
                  post_url: Type.String({ description: 'URL of the post' }),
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
    toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        {
          id: Type.Integer({ description: 'The ID of the post to perform the action on' }),
          post_action_type_id: Type.Integer({
            description: 'The ID of the post action type (e.g., 2 for like)',
          }),
          flag_topic: Type.Optional(
            Type.Boolean({ description: 'Whether to flag the entire topic' }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
