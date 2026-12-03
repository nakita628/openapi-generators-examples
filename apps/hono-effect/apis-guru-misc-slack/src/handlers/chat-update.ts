import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const chatUpdateHandler = new Hono().post(
  '/chat.update',
  sValidator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  sValidator(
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
