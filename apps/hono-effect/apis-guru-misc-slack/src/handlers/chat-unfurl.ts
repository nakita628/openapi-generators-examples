import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const chatUnfurlHandler = new Hono().post(
  '/chat.unfurl',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        channel: Schema.String.annotate({ description: 'Channel ID of the message' }),
        ts: Schema.String.annotate({
          description: 'Timestamp of the message to add unfurl behavior to.',
        }),
        unfurls: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'URL-encoded JSON map with keys set to URLs featured in the the message, pointing to their unfurl blocks or message attachments.',
          }),
        ),
        user_auth_message: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Provide a simply-formatted string to send as an ephemeral message to the user as invitation to authenticate further and enable full unfurling behavior',
          }),
        ),
        user_auth_required: Schema.optionalKey(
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
                'Set to `true` or `1` to indicate the user must install your Slack app to trigger unfurls for this domain',
            }),
        ),
        user_auth_url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Send users to this custom URL where they will complete authentication in your app to fully trigger unfurling. Value should be properly URL-encoded.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
