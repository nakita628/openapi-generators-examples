import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    channel: Schema.String,
                    message: Schema.Struct({
                      attachments: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      blocks: Schema.optionalKey(Schema.Struct({})),
                      text: Schema.String,
                    }),
                    ok: DefsOkTrueSchema,
                    text: Schema.String,
                    ts: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['channel', 'message', 'ok', 'text', 'ts'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response of chat.update method',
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
            examples: { response: { value: { error: 'cant_update_message', ok: false } } },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    callstack: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Note: PHP callstack is only visible in dev/qa',
                      }),
                    ),
                    error: Schema.Literals([
                      'message_not_found',
                      'cant_update_message',
                      'channel_not_found',
                      'edit_window_closed',
                      'msg_too_long',
                      'too_many_attachments',
                      'rate_limited',
                      'no_text',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'token_revoked',
                      'no_permission',
                      'invalid_arg_name',
                      'invalid_array_arg',
                      'invalid_charset',
                      'invalid_form_data',
                      'invalid_post_type',
                      'missing_post_type',
                      'request_timeout',
                      'invalid_json',
                      'json_not_object',
                      'upgrade_required',
                      'fatal_error',
                      'is_inactive',
                    ]),
                    ok: DefsOkFalseSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['callstack', 'error', 'ok'].includes(key)),
                    ),
                  )
                  .annotate({ description: 'Schema for error response chat.update method' }),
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
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        as_user: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
          }),
        ),
        attachments: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
          }),
        ),
        blocks: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
          }),
        ),
        channel: Schema.String.annotate({
          description: 'Channel containing the message to be updated.',
        }),
        link_names: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
          }),
        ),
        parse: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
          }),
        ),
        text: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
          }),
        ),
        ts: Schema.String.annotate({ description: 'Timestamp of the message to be updated.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
