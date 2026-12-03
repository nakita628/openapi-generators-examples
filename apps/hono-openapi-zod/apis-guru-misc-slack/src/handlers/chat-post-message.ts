import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  channel: DefsChannelSchema,
                  message: ObjsMessageSchema,
                  ok: DefsOkTrueSchema,
                  ts: DefsTsSchema,
                })
                .meta({ description: 'Schema for successful response of chat.postMessage method' }),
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
              z
                .strictObject({
                  callstack: z
                    .string()
                    .meta({ description: 'Note: PHP callstack is only visible in dev/qa' })
                    .exactOptional(),
                  error: z.enum([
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
                })
                .meta({ description: 'Schema for error response chat.postMessage method' }),
            ),
          },
        },
        description: 'Typical error response if too many attachments are included',
      },
    },
    security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    tags: ['chat'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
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
