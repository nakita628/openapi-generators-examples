import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AnchorSchema,
  RequiredContentSchema,
  OptionalContentSchema,
  ReactionTypeSchema,
  EmojiCodeSchema,
} from '../components'

export const messagesHandler = new Hono()
  .get(
    '/messages',
    sValidator(
      'query',
      z.object({
        anchor: AnchorSchema.exactOptional(),
        include_anchor: z.stringbool().default(true).exactOptional(),
        anchor_date: z.string().exactOptional(),
        num_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        num_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        client_gravatar: z.stringbool().default(true).exactOptional(),
        apply_markdown: z.stringbool().default(true).exactOptional(),
        use_first_unread_anchor: z.stringbool().default(false).exactOptional(),
        allow_empty_topic_name: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages',
    sValidator(
      'form',
      z.object({
        type: z
          .enum(['direct', 'channel', 'stream', 'private'])
          .meta({
            description:
              'The type of message to be sent.\n\n`"direct"` for a direct message and `"stream"` or `"channel"` for a\nchannel message.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to request a channel message.\n\nIn Zulip 7.0 (feature level 174), `"direct"` was added as\nthe preferred way to request a direct message, deprecating the original\n`"private"`. While `"private"` is still supported for requesting direct\nmessages, clients are encouraged to use to the modern convention with\nservers that support it, because support for `"private"` will eventually\nbe removed.\n',
            examples: ['direct'],
          }),
        to: z
          .union([
            z.string(),
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              ),
            ),
          ])
          .meta({
            description:
              'The channel or users receiving the message.\n\nFor channel messages, this is either the name or integer ID of the\nchannel.\n\nFor direct messages, this is either a list containing integer user IDs or\na list containing string Zulip API email addresses. The ID or email\naddress of the user sending the message can be included in the list, but\nwill be ignored by the server, unless the user sending the message is the\nonly recipient of the message.\n\n**Changes**: In Zulip 2.0.0, support for using user/channel IDs was added.\n',
            examples: [[9, 10]],
          }),
        content: RequiredContentSchema,
        topic: z
          .string()
          .meta({
            description:
              'The topic of the message. Only required for channel messages\n(`"type": "stream"` or `"type": "channel"`), ignored otherwise.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n\nNew in Zulip 2.0.0. Previous Zulip releases encoded\nthis as `subject`, which is currently a deprecated alias.\n',
            examples: ['Castle'],
          })
          .exactOptional(),
        queue_id: z
          .string()
          .meta({
            description:
              'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo),\nthe [event queue](/api/register-queue) ID for the client.\n\nIf passed, `local_id` is required.\n\nIf the message is successfully sent, the server will include\n`local_message_id` in the [`message` event](/api/get-events#message) that\nthe client with this `queue_id` will receive.\n',
            examples: ['fb67bf8a-c031-47cc-84cf-ed80accacda8'],
          })
          .exactOptional(),
        local_id: z
          .string()
          .meta({
            description:
              'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo),\na unique string-format identifier chosen freely by the client.\n\nIf passed, `queue_id` is required.\n\nIf the message is successfully sent, the server will pass it back to\nthe client without inspecting it as `local_message_id` in the\n[`message` event](/api/get-events#message) that the client with the\nabove `queue_id` will receive.\n',
            examples: ['100.01'],
          })
          .exactOptional(),
        read_by_sender: z
          .stringbool()
          .meta({
            description:
              'Whether the message should be initially marked read by its\nsender. If unspecified, the server uses a heuristic based\non the client name.\n\n**Changes**: New in Zulip 8.0 (feature level 236).\n',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:message_id/history',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ allow_empty_topic_name: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/flags',
    sValidator(
      'form',
      z.object({
        messages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .meta({
            description: 'An array containing the IDs of the target messages.\n',
            examples: [[4, 8, 15]],
          }),
        op: z
          .enum(['add', 'remove'])
          .meta({ description: 'Whether to `add` the flag or `remove` it.\n', examples: ['add'] }),
        flag: z
          .string()
          .meta({ description: 'The flag that should be added/removed.\n', examples: ['read'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/flags/narrow',
    sValidator(
      'form',
      z.object({
        anchor: z.intersection(
          AnchorSchema,
          z
            .any()
            .meta({
              description:
                'Integer message ID to anchor updating of flags. Supports special\nstring values for when the client wants the server to compute the anchor\nto use:\n\n- `newest`: The most recent message.\n- `oldest`: The oldest message.\n- `first_unread`: The oldest unread message matching the\n  query, if any; otherwise, the most recent message.\n',
              examples: ['43'],
            }),
        ),
        include_anchor: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether a message with the specified ID matching the narrow\nshould be included in the update range.\n',
            examples: [false],
          })
          .exactOptional(),
        num_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the number of messages preceding the anchor in the\nupdate range. The server may decrease this to bound\ntransaction sizes.\n',
            examples: [4],
          }),
        num_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the number of messages following the anchor in the\nupdate range. The server may decrease this to bound\ntransaction sizes.\n',
            examples: [8],
          }),
        narrow: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.strictObject({
                  operator: z.string(),
                  operand: z.union([
                    z.string(),
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                    z.preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    ),
                  ]),
                  negated: z.stringbool().exactOptional(),
                }),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()).length(2),
                ),
              ]),
            ),
          )
          .default([])
          .meta({
            description:
              'The narrow you want update flags within. See how to\n[construct a narrow](/api/construct-narrow).\n\nNote that, when adding the `read` flag to messages, clients should\nconsider including a narrow with the `is:unread` filter as an\noptimization. Including that filter takes advantage of the fact that\nthe server has a database index for unread messages.\n\n**Changes**: See [changes section](/api/construct-narrow#changes)\nof search/narrow filter documentation.\n',
            examples: [[{ operand: 'Denmark', operator: 'channel' }]],
          }),
        op: z
          .enum(['add', 'remove'])
          .meta({ description: 'Whether to `add` the flag or `remove` it.\n', examples: ['add'] }),
        flag: z
          .string()
          .meta({
            description:
              'The flag that should be added/removed. See [available\nflags](/api/update-message-flags#available-flags).\n',
            examples: ['read'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/render',
    sValidator(
      'form',
      z.object({
        content: RequiredContentSchema,
        populate_url_embed_data: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "Whether the server should populate\n[URL embed data](/help/image-video-and-website-previews)\nfor the links in `content`: data the server already has is\nincluded in `rendered`, and the rest is fetched\nasynchronously. If that changes the rendered content, it is\ndelivered to the requesting user via a\n[`url_embed_data` event](/api/get-events#url_embed_data), so\nthat a client displaying the rendered content can live-update\nit. See the event's documentation for when it is not sent.\n\nOnly links that would get URL embeds if `content` were sent\nas a message are populated. For example, links to websites\nare not populated for bots, or if the organization has\ndisabled website previews.\n\n**Changes**: New in Zulip 13.0 (feature level 513).\n",
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:message_id/reactions',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        emoji_name: z
          .string()
          .meta({
            description:
              "The target emoji's human-readable name.\n\nTo find an emoji's name, hover over a message to reveal\nthree icons on the right, then click the smiley face icon.\nImages of available reaction emojis appear. Hover over the\nemoji you want, and note that emoji's text name.\n",
            examples: ['octopus'],
          }),
        emoji_code: EmojiCodeSchema.exactOptional(),
        reaction_type: ReactionTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messages/:message_id/reactions',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        emoji_name: z
          .string()
          .meta({
            description:
              "The target emoji's human-readable name.\n\nTo find an emoji's name, hover over a message to reveal\nthree icons on the right, then click the smiley face icon.\nImages of available reaction emojis appear. Hover over the\nemoji you want, and note that emoji's text name.\n",
            examples: ['octopus'],
          })
          .exactOptional(),
        emoji_code: EmojiCodeSchema.exactOptional(),
        reaction_type: ReactionTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:message_id/read_receipts',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/messages/matches_narrow', (c) => { throw new Error('Not implemented') })
  .get(
    '/messages/:message_id',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        apply_markdown: z.stringbool().default(true).exactOptional(),
        allow_empty_topic_name: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messages/:message_id',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messages/:message_id',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        topic: z
          .string()
          .meta({
            description:
              'The topic to move the message(s) to, to request changing the topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length\n\nShould only be sent when changing the topic, and will throw an error\nif the target message is not a channel message.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\nYou can [resolve topics](/help/resolve-a-topic) by editing the topic to\n`✔ {original_topic}` with the `propagate_mode` parameter set to\n`"change_all"`. The empty string topic cannot be marked as resolved.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n\nNew in Zulip 2.0.0. Previous Zulip releases encoded this as `subject`,\nwhich is currently a deprecated alias.\n',
            examples: ['Castle'],
          })
          .exactOptional(),
        propagate_mode: z
          .enum(['change_one', 'change_later', 'change_all'])
          .default('change_one')
          .meta({
            description:
              'Which message(s) should be edited:\n\n- `"change_later"`: The target message and all following messages.\n- `"change_one"`: Only the target message.\n- `"change_all"`: All messages in this topic.\n\nOnly the default value of `"change_one"` is valid when editing\nonly the content of a message.\n\nThis parameter determines both which messages get moved and also whether\nclients that are currently narrowed to the topic containing the message\nshould navigate or adjust their compose box recipient to point to the\npost-edit channel/topic.\n',
            examples: ['change_all'],
          })
          .exactOptional(),
        send_notification_to_old_thread: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'Whether to send an automated message to the old topic to\nnotify users where the messages were moved to.\n\n**Changes**: Before Zulip 6.0 (feature level 152), this parameter\nhad a default of `true` and was ignored unless the channel was changed.\n\nNew in Zulip 3.0 (feature level 9).\n',
            examples: [true],
          })
          .exactOptional(),
        send_notification_to_new_thread: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Whether to send an automated message to the new topic to\nnotify users where the messages came from.\n\nIf the move is just [resolving/unresolving a topic](/help/resolve-a-topic),\nthis parameter will not trigger an additional notification.\n\n**Changes**: Before Zulip 6.0 (feature level 152), this parameter\nwas ignored unless the channel was changed.\n\nNew in Zulip 3.0 (feature level 9).\n',
            examples: [true],
          })
          .exactOptional(),
        content: OptionalContentSchema.exactOptional(),
        prev_content_sha256: z
          .string()
          .meta({
            description:
              "An optional SHA-256 hash of the previous raw content of the message\nthat the client has at the time of the request.\n\nIf provided, the server will return an error if it does not match the\nSHA-256 hash of the message's content stored in the database.\n\nClients can use this feature to prevent races where multiple clients\nsave conflicting edits to a message.\n\n**Changes**: New in Zulip 11.0 (feature level 379).\n",
            examples: ['6ae8a75555209fd6c44157c0aed8016e763ff435a19cf186f76863140143ff72'],
          })
          .exactOptional(),
        stream_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "The channel ID to move the message(s) to, to request moving\nmessages to another channel.\n\nShould only be sent when changing the channel. Will throw an error\nif the target message is not a channel message.\n\nNote that a message's content and channel cannot be changed at the\nsame time, so sending both `content` and `stream_id` parameters will\nthrow an error.\n\n**Changes**: Prior to Zulip 13.0 (feature level 509), passing the channel\nID that the target message is currently in was processed as a successful\nchannel move, even if the target message was not moved (i.e., neither its\nchannel nor topic were changed).\n\nNew in Zulip 3.0 (feature level 1).\n",
            examples: [43],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:message_id/report',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        report_type: z
          .string()
          .meta({
            description:
              'The reason that best describes why the current user is reporting the\ntarget message for moderation.\n\nMust be one of the `key` values in the `server_report_message_types`\nfield in the [`POST /register`](/api/register-queue) response.\n\n**Changes**: Prior to Zulip 12.0 (feature level 435), the allowed\nvalues for this parameter were limited to: `"harassment"`,\n`"inappropriate"`, `"norms"`, `"other"`, `"spam"`.\n',
            examples: ['harassment'],
          }),
        description: z
          .string()
          .meta({
            description:
              'A short description with additional context about why the current user\nis reporting the target message for moderation.\n\nClients should limit this string to 1000 Unicode code points.\n\nIf the `report_type` parameter is `"other"`, this parameter is required,\nand its value cannot be an empty string.\n',
            examples: [
              'This message insults and mocks Frodo, which is against the code of conduct.',
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:message_id/typing',
    sValidator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        op: z
          .enum(['start', 'stop'])
          .meta({
            description:
              'Whether the user has started (`"start"`) or stopped (`"stop"`) editing.\n',
            examples: ['start'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
