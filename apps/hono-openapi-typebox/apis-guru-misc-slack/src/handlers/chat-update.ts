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

export const chatUpdateHandler = new Hono().post(
  '/chat.update',
  describeRoute({
    description: 'Updates a message.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.update',
    },
    operationId: 'chat_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: 'C024BE91L',
                  message: { text: 'Updated text you carefully authored', user: 'U34567890' },
                  ok: true,
                  text: 'Updated text you carefully authored',
                  ts: '1401383885.000061',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    channel: Type.String(),
                    message: Type.Object({
                      attachments: Type.Optional(Type.Array(Type.Object({}))),
                      blocks: Type.Optional(Type.Object({})),
                      text: Type.String(),
                    }),
                    ok: DefsOkTrueSchema,
                    text: Type.String(),
                    ts: Type.String(),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response of chat.update method',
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
            examples: { response: { value: { error: 'cant_update_message', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('message_not_found'),
                      Type.Literal('cant_update_message'),
                      Type.Literal('channel_not_found'),
                      Type.Literal('edit_window_closed'),
                      Type.Literal('msg_too_long'),
                      Type.Literal('too_many_attachments'),
                      Type.Literal('rate_limited'),
                      Type.Literal('no_text'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('request_timeout'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('upgrade_required'),
                      Type.Literal('fatal_error'),
                      Type.Literal('is_inactive'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response chat.update method',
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
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        as_user: Type.Optional(
          Type.String({
            description:
              'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
          }),
        ),
        attachments: Type.Optional(
          Type.String({
            description:
              "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
          }),
        ),
        blocks: Type.Optional(
          Type.String({
            description:
              "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
          }),
        ),
        channel: Type.String({ description: 'Channel containing the message to be updated.' }),
        link_names: Type.Optional(
          Type.String({
            description:
              'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
          }),
        ),
        parse: Type.Optional(
          Type.String({
            description:
              'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
          }),
        ),
        text: Type.Optional(
          Type.String({
            description:
              "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
          }),
        ),
        ts: Type.String({ description: 'Timestamp of the message to be updated.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
