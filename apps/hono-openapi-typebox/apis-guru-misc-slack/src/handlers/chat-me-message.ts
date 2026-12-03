import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsChannelSchema, DefsOkFalseSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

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

export const chatMeMessageHandler = new Hono().post(
  '/chat.meMessage',
  describeRoute({
    description: 'Share a me message into a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.meMessage',
    },
    operationId: 'chat_meMessage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: { value: { channel: 'C024BE7LR', ok: true, ts: '1417671948.000006' } },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    channel: Type.Optional(DefsChannelSchema),
                    ok: DefsOkTrueSchema,
                    ts: Type.Optional(DefsTsSchema),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from chat.meMessage method',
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
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('channel_not_found'),
                      Type.Literal('not_in_channel'),
                      Type.Literal('is_archived'),
                      Type.Literal('msg_too_long'),
                      Type.Literal('no_text'),
                      Type.Literal('rate_limited'),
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
                    description: 'Schema for error response from chat.meMessage method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    tags: ['chat'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channel: Type.Optional(
          Type.String({
            description:
              'Channel to send message to. Can be a public channel, private group or IM channel. Can be an encoded ID, or a name.',
          }),
        ),
        text: Type.Optional(Type.String({ description: 'Text of the message to send.' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
