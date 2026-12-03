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

export const adminConversationsRenameHandler = new Hono().post(
  '/admin.conversations.rename',
  describeRoute({
    description: 'Rename a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.rename',
    },
    operationId: 'admin_conversations_rename',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response of admin.conversations.rename',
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
                      Type.Literal('channel_not_found'),
                      Type.Literal('channel_type_not_supported'),
                      Type.Literal('restricted_action'),
                      Type.Literal('could_not_rename_channel'),
                      Type.Literal('default_org_wide_channel'),
                      Type.Literal('name_taken'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from admin.conversations.rename',
                  },
                ),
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
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channel_id: Type.String({ description: 'The channel to rename.' }),
        name: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
