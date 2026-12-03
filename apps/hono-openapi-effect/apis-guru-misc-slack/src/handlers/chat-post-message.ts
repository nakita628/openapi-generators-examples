import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTsSchema,
  ObjsMessageSchema,
} from '../components'

export const chatPostMessageHandler = new Hono().post(
  '/chat.postMessage',
  describeRoute({
    description: 'Sends a message to a channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/chat.postMessage',
    },
    operationId: 'chat_postMessage',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channel: 'C1H9RESGL',
                  message: {
                    attachments: [
                      {
                        fallback: "This is an attachment's fallback",
                        id: 1,
                        text: 'This is an attachment',
                      },
                    ],
                    bot_id: 'B19LU7CSY',
                    subtype: 'bot_message',
                    text: "Here's a message for you",
                    ts: '1503435956.000247',
                    type: 'message',
                    username: 'ecto1',
                  },
                  ok: true,
                  ts: '1503435956.000247',
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    channel: DefsChannelSchema,
                    message: ObjsMessageSchema,
                    ok: DefsOkTrueSchema,
                    ts: DefsTsSchema,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['channel', 'message', 'ok', 'ts'].includes(key),
                      ),
                    ),
                  )
                  .annotate({
                    description: 'Schema for successful response of chat.postMessage method',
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
            examples: { response: { value: { error: 'too_many_attachments', ok: false } } },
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
                      'channel_not_found',
                      'not_in_channel',
                      'is_archived',
                      'msg_too_long',
                      'no_text',
                      'too_many_attachments',
                      'rate_limited',
                      'not_authed',
                      'invalid_auth',
                      'account_inactive',
                      'invalid_arg_name',
                      'invalid_array_arg',
                      'invalid_charset',
                      'invalid_form_data',
                      'invalid_post_type',
                      'missing_post_type',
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
                  .annotate({ description: 'Schema for error response chat.postMessage method' }),
              ),
            ),
          },
        },
        description: 'Typical error response if too many attachments are included',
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
              'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [authorship](#authorship) below.',
          }),
        ),
        attachments: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A JSON-based array of structured attachments, presented as a URL-encoded string.',
          }),
        ),
        blocks: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A JSON-based array of structured blocks, presented as a URL-encoded string.',
          }),
        ),
        channel: Schema.String.annotate({
          description:
            'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
        }),
        icon_emoji: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
          }),
        ),
        icon_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
          }),
        ),
        link_names: Schema.optionalKey(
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
            .annotate({ description: 'Find and link channel names and usernames.' }),
        ),
        mrkdwn: Schema.optionalKey(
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
                'Disable Slack markup parsing by setting to `false`. Enabled by default.',
            }),
        ),
        parse: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
          }),
        ),
        reply_broadcast: Schema.optionalKey(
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
                'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
            }),
        ),
        text: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
          }),
        ),
        thread_ts: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
          }),
        ),
        unfurl_links: Schema.optionalKey(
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
              description: 'Pass true to enable unfurling of primarily text-based content.',
            }),
        ),
        unfurl_media: Schema.optionalKey(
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
            .annotate({ description: 'Pass false to disable unfurling of media content.' }),
        ),
        username: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
