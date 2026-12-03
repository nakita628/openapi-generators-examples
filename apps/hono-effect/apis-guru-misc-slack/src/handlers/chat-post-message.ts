import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const chatPostMessageHandler = new Hono().post(
  '/chat.postMessage',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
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
