import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const chatScheduleMessageHandler = new Hono().post(
  '/chat.scheduleMessage',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  ),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        as_user: Schema.optionalKey(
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
                'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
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
        channel: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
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
        parse: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
          }),
        ),
        post_at: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unix EPOCH timestamp of time in future to send the message.',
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
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
