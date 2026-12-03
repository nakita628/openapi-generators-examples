import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsChannelSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const chatGetPermalinkHandler = new Hono().get(
  '/chat.getPermalink',
  describeRoute({
    description: 'Retrieve a permalink URL for a specific extant message',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.getPermalink',
    },
    operationId: 'chat_getPermalink',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: 'C1H9RESGA',
                  ok: true,
                  permalink: 'https://ghostbusters.slack.com/archives/C1H9RESGA/p135854651500008',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    channel: DefsChannelSchema,
                    ok: DefsOkTrueSchema,
                    permalink: Type.String({ format: 'uri' }),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response chat.getPermalink',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Standard success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'channel_not_found', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('channel_not_found'),
                      Type.Literal('message_not_found'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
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
                    description: 'Schema for error response from chat.getPermalink method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Error response when channel cannot be found',
      },
    },
    security: [{ slackAuth: ['none'] }],
    tags: ['chat'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({ token: Type.String(), channel: Type.String(), message_ts: Type.String() }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
