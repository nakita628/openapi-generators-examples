import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const chatUpdateHandler = new Hono().post(
  '/chat.update',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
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
  (c) => { throw new Error('Not implemented') },
)
