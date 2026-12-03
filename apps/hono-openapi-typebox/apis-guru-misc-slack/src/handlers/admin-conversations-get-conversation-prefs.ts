import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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
              toStandardSchemaV1(
                Type.Object(
                  {
                    ok: DefsOkTrueSchema,
                    prefs: Type.Optional(
                      Type.Object({
                        can_thread: Type.Optional(
                          Type.Object({
                            type: Type.Optional(Type.Array(Type.String())),
                            user: Type.Optional(Type.Array(Type.String())),
                          }),
                        ),
                        who_can_post: Type.Optional(
                          Type.Object({
                            type: Type.Optional(Type.Array(Type.String())),
                            user: Type.Optional(Type.Array(Type.String())),
                          }),
                        ),
                      }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Schema for successful response of admin.conversations.getConversationPrefs',
                  },
                ),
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
              toStandardSchemaV1(
                Type.Object(
                  {
                    error: Type.Union([
                      Type.Literal('feature_not_enabled'),
                      Type.Literal('not_an_admin'),
                      Type.Literal('not_an_enterprise'),
                      Type.Literal('restricted_action'),
                      Type.Literal('missing_scope'),
                      Type.Literal('channel_not_found'),
                      Type.Literal('channel_type_not_supported'),
                      Type.Literal('could_not_get_conversation_prefs'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Schema for error response from admin.conversations.getConversationPrefs',
                  },
                ),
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
  validator('query', toStandardSchemaV1(Type.Object({ channel_id: Type.String() }))),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
