import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatPostMessageHandler = new Hono().post(
  '/chat.postMessage',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      as_user: z
        .string()
        .meta({
          description:
            'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [authorship](#authorship) below.',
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
            'Channel, private group, or IM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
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
      mrkdwn: z
        .stringbool()
        .meta({
          description: 'Disable Slack markup parsing by setting to `false`. Enabled by default.',
        })
        .exactOptional(),
      parse: z
        .string()
        .meta({
          description:
            'Change how messages are treated. Defaults to `none`. See [below](#formatting).',
        })
        .exactOptional(),
      reply_broadcast: z
        .stringbool()
        .meta({
          description:
            'Used in conjunction with `thread_ts` and indicates whether reply should be made visible to everyone in the channel or conversation. Defaults to `false`.',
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
            "Provide another message's `ts` value to make this message a reply. Avoid using a reply's `ts` value; use its parent instead.",
        })
        .exactOptional(),
      unfurl_links: z
        .stringbool()
        .meta({ description: 'Pass true to enable unfurling of primarily text-based content.' })
        .exactOptional(),
      unfurl_media: z
        .stringbool()
        .meta({ description: 'Pass false to disable unfurling of media content.' })
        .exactOptional(),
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
