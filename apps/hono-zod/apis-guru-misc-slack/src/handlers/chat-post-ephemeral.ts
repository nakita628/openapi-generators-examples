import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatPostEphemeralHandler = new Hono().post(
  '/chat.postEphemeral',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      as_user: z
        .stringbool()
        .meta({
          description:
            'Pass true to post the message as the authed user. Defaults to true if the chat:write:bot scope is not included. Otherwise, defaults to false.',
        })
        .exactOptional(),
      attachments: z
        .string()
        .meta({
          description:
            'A JSON-based array of structured attachments, presented as a URL-encoded string.',
        })
        .exactOptional(),
      blocks: z
        .string()
        .meta({
          description:
            'A JSON-based array of structured blocks, presented as a URL-encoded string.',
        })
        .exactOptional(),
      channel: z
        .string()
        .meta({
          description:
            'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name.',
        }),
      icon_emoji: z
        .string()
        .meta({
          description:
            'Emoji to use as the icon for this message. Overrides `icon_url`. Must be used in conjunction with `as_user` set to `false`, otherwise ignored. See [authorship](#authorship) below.',
        })
        .exactOptional(),
      icon_url: z
        .string()
        .meta({
          description:
            'URL to an image to use as the icon for this message. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.',
        })
        .exactOptional(),
      link_names: z
        .stringbool()
        .meta({ description: 'Find and link channel names and usernames.' })
        .exactOptional(),
      parse: z
        .string()
        .meta({
          description:
            'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
        })
        .exactOptional(),
      text: z
        .string()
        .meta({
          description:
            'How this field works and whether it is required depends on other fields you use in your API call. [See below](#text_usage) for more detail.',
        })
        .exactOptional(),
      thread_ts: z
        .string()
        .meta({
          description:
            "Provide another message's `ts` value to post this message in a thread. Avoid using a reply's `ts` value; use its parent's value instead. Ephemeral messages in threads are only shown if there is already an active thread.",
        })
        .exactOptional(),
      user: z
        .string()
        .meta({
          description:
            '`id` of the user who will receive the ephemeral message. The user should be in the channel specified by the `channel` argument.',
        }),
      username: z
        .string()
        .meta({
          description:
            "Set your bot's user name. Must be used in conjunction with `as_user` set to false, otherwise ignored. See [authorship](#authorship) below.",
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
