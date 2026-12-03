import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatUpdateHandler = new Hono().post(
  '/chat.update',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      as_user: z
        .string()
        .meta({
          description:
            'Pass true to update the message as the authed user. [Bot users](/bot-users) in this context are considered authed users.',
        })
        .exactOptional(),
      attachments: z
        .string()
        .meta({
          description:
            "A JSON-based array of structured attachments, presented as a URL-encoded string. This field is required when not presenting `text`. If you don't include this field, the message's previous `attachments` will be retained. To remove previous `attachments`, include an empty array for this field.",
        })
        .exactOptional(),
      blocks: z
        .string()
        .meta({
          description:
            "A JSON-based array of [structured blocks](/block-kit/building), presented as a URL-encoded string. If you don't include this field, the message's previous `blocks` will be retained. To remove previous `blocks`, include an empty array for this field.",
        })
        .exactOptional(),
      channel: z.string().meta({ description: 'Channel containing the message to be updated.' }),
      link_names: z
        .string()
        .meta({
          description:
            'Find and link channel names and usernames. Defaults to `none`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `none`.',
        })
        .exactOptional(),
      parse: z
        .string()
        .meta({
          description:
            'Change how messages are treated. Defaults to `client`, unlike `chat.postMessage`. Accepts either `none` or `full`. If you do not specify a value for this field, the original value set for the message will be overwritten with the default, `client`.',
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            "New text for the message, using the [default formatting rules](/reference/surfaces/formatting). It's not required when presenting `blocks` or `attachments`.",
        })
        .exactOptional(),
      ts: z.string().meta({ description: 'Timestamp of the message to be updated.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
