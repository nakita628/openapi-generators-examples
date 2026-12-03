import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  describeRoute({
    operationId: 'performPostAction',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  actions_summary: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        acted: Schema.optionalKey(Schema.Boolean),
                        can_undo: Schema.optionalKey(Schema.Boolean),
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  ),
                  admin: Schema.optionalKey(Schema.Boolean),
                  avatar_template: Schema.optionalKey(Schema.String),
                  can_delete: Schema.optionalKey(Schema.Boolean),
                  can_edit: Schema.optionalKey(Schema.Boolean),
                  can_recover: Schema.optionalKey(Schema.Boolean),
                  can_view_edit_history: Schema.optionalKey(Schema.Boolean),
                  can_wiki: Schema.optionalKey(Schema.Boolean),
                  cooked: Schema.optionalKey(Schema.String),
                  created_at: Schema.optionalKey(Schema.String),
                  deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  display_username: Schema.optionalKey(Schema.String),
                  edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  hidden: Schema.optionalKey(Schema.Boolean),
                  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  incoming_link_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  moderator: Schema.optionalKey(Schema.Boolean),
                  name: Schema.optionalKey(Schema.String),
                  notice: Schema.optionalKey(Schema.Struct({})),
                  post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  reviewable_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  reviewable_score_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  reviewable_score_pending_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()),
                  ),
                  score: Schema.optionalKey(Schema.Number),
                  staff: Schema.optionalKey(Schema.Boolean),
                  topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  topic_slug: Schema.optionalKey(Schema.String),
                  trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  updated_at: Schema.optionalKey(Schema.String),
                  user_deleted: Schema.optionalKey(Schema.Boolean),
                  user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  username: Schema.optionalKey(Schema.String),
                  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  wiki: Schema.optionalKey(Schema.Boolean),
                  yours: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            ),
          },
        },
        description: 'post updated',
      },
    },
    summary: 'Like a post and other actions',
    tags: ['Posts'],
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
      Schema.Struct({
        flag_topic: Schema.optionalKey(Schema.Boolean),
        id: Schema.Number.check(Schema.isInt()),
        post_action_type_id: Schema.Number.check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
