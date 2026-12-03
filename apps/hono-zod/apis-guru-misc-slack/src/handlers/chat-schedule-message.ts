import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const chatScheduleMessageHandler = new Hono().post(
  '/chat.scheduleMessage',
  sValidator('header', z.object({ token: z.string().exactOptional() })),
  sValidator(
    'form',
    z.object({
      as_user: z
        .stringbool()
        .meta({
          description:
            'Pass true to post the message as the authed user, instead of as a bot. Defaults to false. See [chat.postMessage](chat.postMessage#authorship).',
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
            'Channel, private group, or DM channel to send message to. Can be an encoded ID, or a name. See [below](#channels) for more details.',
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
            'Change how messages are treated. Defaults to `none`. See [chat.postMessage](chat.postMessage#formatting).',
        })
        .exactOptional(),
      post_at: z
        .string()
        .meta({ description: 'Unix EPOCH timestamp of time in future to send the message.' })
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
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
