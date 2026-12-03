import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const chatUnfurlHandler = new Hono().post(
  '/chat.unfurl',
  describeRoute({
    description: 'Provide custom unfurl behavior for user-posted URLs',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.unfurl',
    },
    operationId: 'chat_unfurl',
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
                    description: 'Schema for successful response from chat.unfurl method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical, minimal success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'cannot_unfurl_url', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('cannot_unfurl_url'),
                      Type.Literal('cannot_find_service'),
                      Type.Literal('missing_unfurls'),
                      Type.Literal('cannot_prompt'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
                      Type.Literal('user_is_bot'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                      Type.Literal('fatal_error'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from chat.unfurl method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['links:write'] }],
    tags: ['chat'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channel: Type.String({ description: 'Channel ID of the message' }),
        ts: Type.String({ description: 'Timestamp of the message to add unfurl behavior to.' }),
        unfurls: Type.Optional(
          Type.String({
            description:
              'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
          }),
        ),
        user_auth_message: Type.Optional(
          Type.String({
            description:
              'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
          }),
        ),
        user_auth_required: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        user_auth_url: Type.Optional(
          Type.String({
            description:
              'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
