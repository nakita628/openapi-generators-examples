import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../components'

export const adminConversationsGetTeamsHandler = new Hono().get(
  '/admin.conversations.getTeams',
  describeRoute({
    description:
      'Get all the workspaces a given public or private channel is connected to within this Enterprise org.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.getTeams',
    },
    operationId: 'admin_conversations_getTeams',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true, teams: ['T1234', 'T5678'] } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    ok: DefsOkTrueSchema,
                    response_metadata: Schema.optionalKey(
                      Schema.StructWithRest(Schema.Struct({ next_cursor: Schema.String }), [
                        Schema.Record(Schema.String, Schema.Unknown),
                      ]).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['next_cursor'].includes(key)),
                        ),
                      ),
                    ),
                    team_ids: Schema.Array(DefsTeamSchema),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['ok', 'response_metadata', 'team_ids'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response of admin.conversations.getTeams',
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
                      'channel_not_found',
                      'channel_type_not_supported',
                      'unsupported_team_type',
                      'restricted_action',
                      'could_not_get_teams',
                      'invalid_cursor',
                      'invalid_limit',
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
                    description: 'Schema for error response from admin.conversations.getTeams',
                  }),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel_id: Schema.String,
        cursor: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
      }),
    ),
  ),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
