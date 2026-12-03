import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsGetConversationPrefsHandler = new Hono().get(
  '/admin.conversations.getConversationPrefs',
  describeRoute({
    description: 'Get conversation preferences for a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.getConversationPrefs',
    },
    operationId: 'admin_conversations_getConversationPrefs',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    ok: DefsOkTrueSchema,
                    prefs: Schema.optionalKey(
                      Schema.Struct({
                        can_thread: Schema.optionalKey(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.Array(Schema.String)),
                            user: Schema.optionalKey(Schema.Array(Schema.String)),
                          }),
                        ),
                        who_can_post: Schema.optionalKey(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.Array(Schema.String)),
                            user: Schema.optionalKey(Schema.Array(Schema.String)),
                          }),
                        ),
                      }),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['ok', 'prefs'].includes(key)),
                    ),
                  )
                  .annotate({
                    description:
                      'Schema for successful response of admin.conversations.getConversationPrefs',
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
                      'restricted_action',
                      'missing_scope',
                      'channel_not_found',
                      'channel_type_not_supported',
                      'could_not_get_conversation_prefs',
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
                      'Schema for error response from admin.conversations.getConversationPrefs',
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
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String }))),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
