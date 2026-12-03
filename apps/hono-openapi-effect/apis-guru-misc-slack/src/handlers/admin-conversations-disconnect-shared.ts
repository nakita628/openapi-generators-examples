import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsDisconnectSharedHandler = new Hono().post(
  '/admin.conversations.disconnectShared',
  describeRoute({
    description: 'Disconnect a connected channel from one or more workspaces.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.disconnectShared',
    },
    operationId: 'admin_conversations_disconnectShared',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ])
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description:
                      'Schema for successful response of admin.conversations.disconnectShared',
                  }),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    error: Schema.Literals([
                      'feature_not_enabled',
                      'not_an_admin',
                      'not_an_enterprise',
                      'channel_not_found',
                      'not_supported',
                      'team_not_found',
                      'restricted_action',
                      'missing_scope',
                      'leaving_team_not_in_channel',
                      'no_teams_to_disconnect',
                      'leaving_team_required',
                      'cannot_kick_team',
                      'cannot_kick_home_team',
                    ]),
                    ok: DefsOkFalseSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description:
                      'Schema for error response from admin.conversations.disconnectShared',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:write'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_id: Schema.String.annotate({
          description: 'The channel to be disconnected from some workspaces.',
        }),
        leaving_team_ids: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The team to be removed from the channel. Currently only a single team id can be specified.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
