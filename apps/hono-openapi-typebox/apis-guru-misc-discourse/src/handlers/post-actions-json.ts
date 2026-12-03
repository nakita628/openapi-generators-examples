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
    operationId: 'performPostAction',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  actions_summary: Type.Optional(
                    Type.Array(
                      Type.Object({
                        acted: Type.Optional(Type.Boolean()),
                        can_undo: Type.Optional(Type.Boolean()),
                        count: Type.Optional(Type.Integer()),
                        id: Type.Optional(Type.Integer()),
                      }),
                    ),
                  ),
                  admin: Type.Optional(Type.Boolean()),
                  avatar_template: Type.Optional(Type.String()),
                  can_delete: Type.Optional(Type.Boolean()),
                  can_edit: Type.Optional(Type.Boolean()),
                  can_recover: Type.Optional(Type.Boolean()),
                  can_view_edit_history: Type.Optional(Type.Boolean()),
                  can_wiki: Type.Optional(Type.Boolean()),
                  cooked: Type.Optional(Type.String()),
                  created_at: Type.Optional(Type.String()),
                  deleted_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  display_username: Type.Optional(Type.String()),
                  edit_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  flair_bg_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  flair_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  flair_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  flair_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  hidden: Type.Optional(Type.Boolean()),
                  id: Type.Optional(Type.Integer()),
                  incoming_link_count: Type.Optional(Type.Integer()),
                  moderator: Type.Optional(Type.Boolean()),
                  name: Type.Optional(Type.String()),
                  notice: Type.Optional(Type.Object({})),
                  post_number: Type.Optional(Type.Integer()),
                  post_type: Type.Optional(Type.Integer()),
                  primary_group_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  quote_count: Type.Optional(Type.Integer()),
                  readers_count: Type.Optional(Type.Integer()),
                  reads: Type.Optional(Type.Integer()),
                  reply_count: Type.Optional(Type.Integer()),
                  reply_to_post_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  reviewable_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  reviewable_score_count: Type.Optional(Type.Integer()),
                  reviewable_score_pending_count: Type.Optional(Type.Integer()),
                  score: Type.Optional(Type.Number()),
                  staff: Type.Optional(Type.Boolean()),
                  topic_id: Type.Optional(Type.Integer()),
                  topic_slug: Type.Optional(Type.String()),
                  trust_level: Type.Optional(Type.Integer()),
                  updated_at: Type.Optional(Type.String()),
                  user_deleted: Type.Optional(Type.Boolean()),
                  user_id: Type.Optional(Type.Integer()),
                  user_title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  username: Type.Optional(Type.String()),
                  version: Type.Optional(Type.Integer()),
                  wiki: Type.Optional(Type.Boolean()),
                  yours: Type.Optional(Type.Boolean()),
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
    toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        flag_topic: Type.Optional(Type.Boolean()),
        id: Type.Integer(),
        post_action_type_id: Type.Integer(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
