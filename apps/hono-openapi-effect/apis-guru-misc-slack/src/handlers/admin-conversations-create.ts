import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsChannelIdSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsCreateHandler = new Hono().post(
  '/admin.conversations.create',
  describeRoute({
    description: 'Create a public or private channel-based conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.create',
    },
    operationId: 'admin_conversations_create',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { channel_id: 'C12345', ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    channel_id: Schema.optionalKey(DefsChannelIdSchema),
                    ok: DefsOkTrueSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['channel_id', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response of admin.conversations.create',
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
                      'name_taken',
                      'restricted_action',
                      'team_not_found',
                      'invalid_team',
                      'invalid_name',
                      'could_not_create_channel',
                      'team_id_or_org_required',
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
                    description: 'Schema for error response from admin.conversations.create',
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
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Description of the public or private channel to create.',
          }),
        ),
        is_private: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'When `true`, creates a private channel instead of a public channel',
          }),
        name: Schema.String.annotate({
          description: 'Name of the public or private channel to create.',
        }),
        org_wide: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
            }),
        ),
        team_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
