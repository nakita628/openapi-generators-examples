import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsConvertToPrivateHandler = new Hono().post(
  '/admin.conversations.convertToPrivate',
  describeRoute({
    description: 'Convert a public channel to a private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.convertToPrivate',
    },
    operationId: 'admin_conversations_convertToPrivate',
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
                      'Schema for successful response of admin.conversations.convertToPrivate',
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
                      'restricted_action',
                      'name_taken',
                      'channel_not_found',
                      'channel_type_not_supported',
                      'default_org_wide_channel',
                      'method_not_supported_for_channel_type',
                      'could_not_convert_channel',
                      'external_channel_migrating',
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
                      'Schema for error response from admin.conversations.convertToPrivate',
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
        channel_id: Schema.String.annotate({ description: 'The channel to convert to private.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
