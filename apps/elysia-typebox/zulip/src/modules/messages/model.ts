import { t, type UnwrapSchema } from 'elysia'
import {
  AttachmentSchema,
  CodedErrorSchema,
  InvalidMessageErrorSchema,
  JsonSuccessBaseSchema,
  MessagesBaseSchema,
  NonExistingChannelNameErrorSchema,
} from '../../components/schemas'

export const MessagesModel = {
  getMessagesQuery: t.Object({
    anchor: t.Optional(t.String()),
    include_anchor: t.Optional(t.Boolean({ default: true })),
    anchor_date: t.Optional(t.String()),
    num_before: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    num_after: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    narrow: t.Optional(
      t.ArrayString(
        t.Union([
          t.Object(
            {
              operator: t.String(),
              operand: t.Union([
                t.String(),
                t.Integer({ maximum: 9007199254740991 }),
                t.Array(t.Integer({ maximum: 9007199254740991 })),
              ]),
              negated: t.Optional(t.Boolean()),
            },
            { additionalProperties: false },
          ),
          t.Array(t.String(), { minItems: 2, maxItems: 2 }),
        ]),
        { default: [] },
      ),
    ),
    client_gravatar: t.Optional(t.Boolean({ default: true })),
    apply_markdown: t.Optional(t.Boolean({ default: true })),
    use_first_unread_anchor: t.Optional(t.Boolean({ default: false })),
    message_ids: t.Optional(t.ArrayString(t.Integer({ maximum: 9007199254740991 }))),
    allow_empty_topic_name: t.Optional(t.Boolean({ default: false })),
  }),
  getMessagesResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Unknown(),
        msg: t.Unknown(),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        anchor: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The same `anchor` specified in the request (or the computed one, if\n`use_first_unread_anchor` is `true`).\n\nOnly present if `message_ids` is not provided.\n',
          }),
        ),
        found_newest: t.Optional(
          t.Boolean({
            description:
              'Whether the server promises that the `messages` list includes the very\nnewest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
          }),
        ),
        found_oldest: t.Optional(
          t.Boolean({
            description:
              'Whether the server promises that the `messages` list includes the very\noldest messages matching the narrow (used by clients that paginate their\nrequests to decide whether there may be more messages to fetch).\n',
          }),
        ),
        found_anchor: t.Optional(
          t.Boolean({
            description:
              'Whether the anchor message is included in the\nresponse. If the message with the ID specified\nin the request does not exist, did not match\nthe narrow, or was excluded via\n`"include_anchor": false`, this will be false.\n',
          }),
        ),
        history_limited: t.Optional(
          t.Boolean({
            description:
              'Whether the message history was limited due to\nplan restrictions. This flag is set to `true`\nonly when the oldest messages(`found_oldest`)\nmatching the narrow is fetched.\n',
          }),
        ),
        messages: t.Array(
          t.Intersect([
            MessagesBaseSchema,
            t.Object(
              {
                avatar_url: t.Optional(t.Unknown()),
                client: t.Optional(t.Unknown()),
                content: t.Optional(t.Unknown()),
                content_type: t.Optional(t.Unknown()),
                display_recipient: t.Optional(t.Unknown()),
                edit_history: t.Optional(t.Unknown()),
                id: t.Optional(t.Unknown()),
                is_me_message: t.Optional(t.Unknown()),
                last_edit_timestamp: t.Optional(t.Unknown()),
                last_moved_timestamp: t.Optional(t.Unknown()),
                reactions: t.Optional(t.Unknown()),
                recipient_id: t.Optional(t.Unknown()),
                sender_email: t.Optional(t.Unknown()),
                sender_full_name: t.Optional(t.Unknown()),
                sender_id: t.Optional(t.Unknown()),
                sender_realm_str: t.Optional(t.Unknown()),
                stream_id: t.Optional(t.Unknown()),
                subject: t.Optional(t.Unknown()),
                submessages: t.Optional(t.Unknown()),
                timestamp: t.Optional(t.Unknown()),
                topic_links: t.Optional(t.Unknown()),
                type: t.Optional(t.Unknown()),
                flags: t.Optional(
                  t.Array(t.String(), {
                    description:
                      "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                  }),
                ),
                match_content: t.Optional(
                  t.String({
                    description:
                      'Only present if keyword search was included among the narrow parameters.\n\nHTML content of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                  }),
                ),
                match_subject: t.Optional(
                  t.String({
                    description:
                      'Only present if keyword search was included among the narrow parameters.\n\nHTML-escaped topic of a queried message that matches the narrow, with\n`<span class="highlight">` elements wrapping the matches for the\nsearch keywords.\n',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
          {
            description:
              'An array of `message` objects.\n\n**Changes**: In Zulip 3.1 (feature level 26), the\n`sender_short_name` field was removed from message\nobjects.\n',
          },
        ),
      },
      {
        additionalProperties: false,
        example: {
          anchor: 21,
          found_newest: true,
          found_anchor: true,
          result: 'success',
          msg: '',
          messages: [
            {
              subject: '',
              sender_realm_str: 'zulip',
              type: 'private',
              content:
                '<p>Security experts agree that relational algorithms are an interesting new topic in the field of networking, and scholars concur.</p>',
              flags: ['read'],
              id: 16,
              display_recipient: [
                {
                  id: 4,
                  is_mirror_dummy: false,
                  email: 'hamlet@zulip.com',
                  full_name: 'King Hamlet',
                },
                { id: 5, is_mirror_dummy: false, email: 'iago@zulip.com', full_name: 'Iago' },
                {
                  id: 8,
                  is_mirror_dummy: false,
                  email: 'prospero@zulip.com',
                  full_name: 'Prospero from The Tempest',
                },
              ],
              content_type: 'text/html',
              is_me_message: false,
              timestamp: 1527921326,
              sender_id: 4,
              sender_full_name: 'King Hamlet',
              recipient_id: 27,
              topic_links: [],
              client: 'ZulipDataImport',
              avatar_url:
                'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
              submessages: [],
              sender_email: 'hamlet@zulip.com',
              reactions: [],
            },
            {
              subject: 'Verona3',
              stream_id: 5,
              sender_realm_str: 'zulip',
              type: 'stream',
              content: '<p>Wait, is this from the frontend js code or backend python code</p>',
              flags: ['read'],
              id: 21,
              display_recipient: 'Verona',
              content_type: 'text/html',
              is_me_message: false,
              timestamp: 1527939746,
              sender_id: 4,
              sender_full_name: 'King Hamlet',
              recipient_id: 20,
              topic_links: [],
              client: 'ZulipDataImport',
              avatar_url:
                'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
              submessages: [],
              sender_email: 'hamlet@zulip.com',
              reactions: [],
            },
          ],
        },
      },
    ),
  ]),
  sendMessageBody: t.Object({
    type: t.UnionEnum(['direct', 'channel', 'stream', 'private'], {
      example: 'direct',
      description:
        'The type of message to be sent.\n\n`"direct"` for a direct message and `"stream"` or `"channel"` for a\nchannel message.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to request a channel message.\n\nIn Zulip 7.0 (feature level 174), `"direct"` was added as\nthe preferred way to request a direct message, deprecating the original\n`"private"`. While `"private"` is still supported for requesting direct\nmessages, clients are encouraged to use to the modern convention with\nservers that support it, because support for `"private"` will eventually\nbe removed.\n',
      default: undefined,
    }),
    to: t.Union(
      [
        t.String(),
        t.Integer({ maximum: 9007199254740991 }),
        t.Array(t.String()),
        t.Array(t.Integer({ maximum: 9007199254740991 })),
      ],
      {
        example: [9, 10],
        description:
          'The channel or users receiving the message.\n\nFor channel messages, this is either the name or integer ID of the\nchannel.\n\nFor direct messages, this is either a list containing integer user IDs or\na list containing string Zulip API email addresses. The ID or email\naddress of the user sending the message can be included in the list, but\nwill be ignored by the server, unless the user sending the message is the\nonly recipient of the message.\n\n**Changes**: In Zulip 2.0.0, support for using user/channel IDs was added.\n',
      },
    ),
    content: t.String({
      example: 'Hello',
      description:
        'The content of the message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n',
    }),
    topic: t.Optional(
      t.String({
        example: 'Castle',
        description:
          'The topic of the message. Only required for channel messages\n(`"type": "stream"` or `"type": "channel"`), ignored otherwise.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n\nNew in Zulip 2.0.0. Previous Zulip releases encoded\nthis as `subject`, which is currently a deprecated alias.\n',
      }),
    ),
    queue_id: t.Optional(
      t.String({
        example: 'fb67bf8a-c031-47cc-84cf-ed80accacda8',
        description:
          'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo),\nthe [event queue](/api/register-queue) ID for the client.\n\nIf passed, `local_id` is required.\n\nIf the message is successfully sent, the server will include\n`local_message_id` in the [`message` event](/api/get-events#message) that\nthe client with this `queue_id` will receive.\n',
      }),
    ),
    local_id: t.Optional(
      t.String({
        example: '100.01',
        description:
          'For clients supporting\n[local echo](https://zulip.readthedocs.io/en/latest/subsystems/sending-messages.html#local-echo),\na unique string-format identifier chosen freely by the client.\n\nIf passed, `queue_id` is required.\n\nIf the message is successfully sent, the server will pass it back to\nthe client without inspecting it as `local_message_id` in the\n[`message` event](/api/get-events#message) that the client with the\nabove `queue_id` will receive.\n',
      }),
    ),
    read_by_sender: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether the message should be initially marked read by its\nsender. If unspecified, the server uses a heuristic based\non the client name.\n\n**Changes**: New in Zulip 8.0 (feature level 236).\n',
      }),
    ),
  }),
  sendMessageResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        id: t.Integer({
          maximum: 9007199254740991,
          description: 'The unique ID assigned to the sent message.\n',
        }),
        message_url: t.String({
          description:
            "A URL that [links directly to the sent\nmessage](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nwithin its conversation.\n\nFor channel messages, [the channel's name is included in the\nURL](/api/zulip-urls#encoding-channels) only when the sender has access to\nthe channel's metadata. Otherwise, a URL referencing the channel by ID alone\nis returned, so that the channel's name is not revealed to a sender who\ncannot otherwise access it (such as a bot with permission to post to the\nchannel but not to read it).\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n",
        }),
        message_link: t.String({
          description:
            'A [Markdown link](/help/format-your-message-using-markdown#links) to the\nsent message within its conversation, matching the link produced by the\n["Copy link to\nmessage"](/help/link-to-a-message-or-conversation#get-a-link-to-a-specific-message)\nfeature in the Zulip web app; for example,\n`[#channel name > topic name @ 💬](message_url)`.\n\nFor direct messages, and for channel messages where the channel name is\nomitted from `message_url` as described above, this is the same plain URL as\n`message_url` since there is no suitable text label for the Markdown link\nformatting.\n\n**Changes**: New in Zulip 13.0 (feature level 508).\n',
        }),
        automatic_new_visibility_policy: t.Optional(
          t.UnionEnum([2, 3], {
            description:
              "If the message's sender had configured their [visibility policy settings](/help/mute-a-topic)\nto potentially automatically follow or unmute topics when sending messages,\nand one of these policies did in fact change the user's visibility policy\nfor the topic where this message was sent, the new value for that user's\nvisibility policy for the recipient topic.\n\nOnly present if the sender's visibility was in fact changed.\n\nThe value can be either [unmuted or followed](/api/update-user-topic#parameter-visibility_policy).\n\nClients will also be notified about the change in policy via a\n`user_topic` event as usual. This field is intended to be used by clients\nto explicitly inform the user when a topic's visibility policy was changed\nautomatically due to sending a message.\n\nFor example, the Zulip web application uses this field to decide whether\nto display a warning or notice suggesting to unmute the topic after\nsending a message to a muted channel. Such a notice would be confusing in\nthe event that the act of sending the message had already resulted in the\nuser automatically unmuting or following the topic in question.\n\n**Changes**: New in Zulip 8.0 (feature level 218).\n",
            default: undefined,
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          id: 42,
          message_url:
            'https://example.zulipchat.com/#narrow/channel/7-test-here/topic/test/near/42',
          message_link:
            '[#test here > test @ 💬](https://example.zulipchat.com/#narrow/channel/7-test-here/topic/test/near/42)',
          automatic_new_visibility_policy: 2,
          result: 'success',
        },
      },
    ),
  ]),
  sendMessageResponse400: t.Union([
    t.Intersect([NonExistingChannelNameErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  getMessageHistoryParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  getMessageHistoryQuery: t.Object({
    allow_empty_topic_name: t.Optional(t.Boolean({ default: false })),
  }),
  getMessageHistoryResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        message_history: t.Optional(
          t.Array(
            t.Object(
              {
                topic: t.Optional(
                  t.String({
                    description: 'The topic of the message immediately\nafter this edit event.\n',
                  }),
                ),
                prev_topic: t.Optional(
                  t.String({
                    description:
                      "Only present if message's topic was edited.\n\nThe topic of the message immediately\nprior to this edit event.\n",
                  }),
                ),
                stream: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "Only present if message's channel was edited.\n\nThe ID of the channel containing the message\nimmediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
                  }),
                ),
                prev_stream: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description:
                      "Only present if message's channel was edited.\n\nThe ID of the channel containing the message immediately\nprior to this edit event.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
                  }),
                ),
                content: t.Optional(
                  t.String({
                    description:
                      'The raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message\nimmediately after this edit event.\n',
                  }),
                ),
                rendered_content: t.Optional(
                  t.String({
                    description:
                      "The rendered HTML representation of `content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                  }),
                ),
                prev_content: t.Optional(
                  t.String({
                    description:
                      "Only present if message's content was edited.\n\nThe raw [Zulip-flavored Markdown](/help/format-your-message-using-markdown) content of the message immediately\nprior to this edit event.\n",
                  }),
                ),
                prev_rendered_content: t.Optional(
                  t.String({
                    description:
                      "Only present if message's content was edited.\n\nThe rendered HTML representation of `prev_content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
                  }),
                ),
                user_id: t.Optional(
                  t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The ID of the user that made the edit.\n\nWill be `null` only for edit history\nevents predating March 2017.\n\nClients can display edit history events where this\nis `null` as modified by either the sender (for content\nedits) or an unknown user (for topic edits).\n',
                    }),
                    t.Null(),
                  ]),
                ),
                content_html_diff: t.Optional(
                  t.String({
                    description:
                      "Only present if message's content was edited.\n\nAn HTML diff between this version of the message\nand the previous one.\n",
                  }),
                ),
                timestamp: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'The UNIX timestamp for this edit.\n',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            {
              description:
                'A chronologically sorted, oldest to newest, array\nof `snapshot` objects, each one with the values of\nthe message after the edit.\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          message_history: [
            {
              content: 'Hello!',
              topic: 'party at my houz',
              rendered_content: '<p>Hello!</p>',
              timestamp: 1530129122,
              user_id: 5,
            },
            {
              topic: 'party at my house',
              content: 'Howdy!',
              prev_content: 'Hello!',
              rendered_content: '<p>Howdy!</p>',
              user_id: 5,
              prev_rendered_content: '<p>Hello!</p>',
              content_html_diff:
                '<div><p><span class="highlight_text_inserted">Howdy!</span></p> <p><span class="highlight_text_deleted">Hello!</span></p></div>',
              prev_topic: 'party at my houz',
              timestamp: 1530129134,
            },
          ],
          msg: '',
          result: 'success',
        },
      },
    ),
  ]),
  getMessageHistoryResponse400: t.Intersect([InvalidMessageErrorSchema, t.Unknown()]),
  updateMessageFlagsBody: t.Object({
    messages: t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
      example: [4, 8, 15],
      description: 'An array containing the IDs of the target messages.\n',
    }),
    op: t.UnionEnum(['add', 'remove'], {
      example: 'add',
      description: 'Whether to `add` the flag or `remove` it.\n',
      default: undefined,
    }),
    flag: t.String({ example: 'read', description: 'The flag that should be added/removed.\n' }),
  }),
  updateMessageFlagsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        messages: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description: 'An array with the IDs of the modified messages.\n',
          }),
        ),
        ignored_because_not_subscribed_channels: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description:
              'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          messages: [4, 18, 15],
          ignored_because_not_subscribed_channels: [12, 13, 9],
          result: 'success',
        },
      },
    ),
  ]),
  updateMessageFlagsForNarrowBody: t.Object({
    anchor: t.String({
      example: '43',
      description:
        'Integer message ID to anchor updating of flags. Supports special\nstring values for when the client wants the server to compute the anchor\nto use:\n\n- `newest`: The most recent message.\n- `oldest`: The oldest message.\n- `first_unread`: The oldest unread message matching the\n  query, if any; otherwise, the most recent message.\n',
    }),
    include_anchor: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Whether a message with the specified ID matching the narrow\nshould be included in the update range.\n',
        default: true,
      }),
    ),
    num_before: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 4,
      description:
        'Limit the number of messages preceding the anchor in the\nupdate range. The server may decrease this to bound\ntransaction sizes.\n',
    }),
    num_after: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 8,
      description:
        'Limit the number of messages following the anchor in the\nupdate range. The server may decrease this to bound\ntransaction sizes.\n',
    }),
    narrow: t.ArrayQuery(
      t.Union([
        t.Object(
          {
            operator: t.String(),
            operand: t.Union([
              t.String(),
              t.Integer({ maximum: 9007199254740991 }),
              t.Array(t.Integer({ maximum: 9007199254740991 })),
            ]),
            negated: t.Optional(t.Boolean()),
          },
          { additionalProperties: false },
        ),
        t.Array(t.String(), { minItems: 2, maxItems: 2 }),
      ]),
      {
        example: [{ operand: 'Denmark', operator: 'channel' }],
        description:
          'The narrow you want update flags within. See how to\n[construct a narrow](/api/construct-narrow).\n\nNote that, when adding the `read` flag to messages, clients should\nconsider including a narrow with the `is:unread` filter as an\noptimization. Including that filter takes advantage of the fact that\nthe server has a database index for unread messages.\n\n**Changes**: See [changes section](/api/construct-narrow#changes)\nof search/narrow filter documentation.\n',
        default: [],
      },
    ),
    op: t.UnionEnum(['add', 'remove'], {
      example: 'add',
      description: 'Whether to `add` the flag or `remove` it.\n',
      default: undefined,
    }),
    flag: t.String({
      example: 'read',
      description:
        'The flag that should be added/removed. See [available\nflags](/api/update-message-flags#available-flags).\n',
    }),
  }),
  updateMessageFlagsForNarrowResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        processed_count: t.Integer({
          maximum: 9007199254740991,
          description:
            'The number of messages that were within the\nupdate range (at most `num_before + 1 +\nnum_after`).\n',
        }),
        updated_count: t.Integer({
          maximum: 9007199254740991,
          description:
            "The number of messages where the flag's\nvalue was changed (at most\n`processed_count`).\n",
        }),
        first_processed_id: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The ID of the oldest message within the\nupdate range, or `null` if the range was\nempty.\n',
          }),
          t.Null(),
        ]),
        last_processed_id: t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The ID of the newest message within the\nupdate range, or `null` if the range was\nempty.\n',
          }),
          t.Null(),
        ]),
        found_oldest: t.Boolean({
          description:
            'Whether the update range reached backward\nfar enough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`first_processed_id`).\n',
        }),
        found_newest: t.Boolean({
          description:
            'Whether the update range reached forward far\nenough to include very oldest message\nmatching the narrow (used by clients doing a\nbulk update to decide whether to issue\nanother request anchored at\n`last_processed_id`).\n',
        }),
        ignored_because_not_subscribed_channels: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description:
              'Only present if the flag is `read` and the operation is `remove`.\n\nZulip has an invariant that all unread messages must be in channels\nthe user is subscribed to. This field will contain a list of the\nchannels whose messages were skipped to mark as unread because the\nuser is not subscribed to them.\n\n**Changes**: New in Zulip 10.0 (feature level 355).\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          processed_count: 11,
          updated_count: 8,
          first_processed_id: 35,
          last_processed_id: 55,
          found_oldest: false,
          found_newest: true,
          ignored_because_not_subscribed_channels: [12, 13, 9],
        },
      },
    ),
  ]),
  renderMessageBody: t.Object({
    content: t.String({
      example: 'Hello',
      description:
        'The content of the message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n',
    }),
    populate_url_embed_data: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Whether the server should populate\n[URL embed data](/help/image-video-and-website-previews)\nfor the links in `content`: data the server already has is\nincluded in `rendered`, and the rest is fetched\nasynchronously. If that changes the rendered content, it is\ndelivered to the requesting user via a\n[`url_embed_data` event](/api/get-events#url_embed_data), so\nthat a client displaying the rendered content can live-update\nit. See the event's documentation for when it is not sent.\n\nOnly links that would get URL embeds if `content` were sent\nas a message are populated. For example, links to websites\nare not populated for bots, or if the organization has\ndisabled website previews.\n\n**Changes**: New in Zulip 13.0 (feature level 513).\n",
        default: false,
      }),
    ),
  }),
  renderMessageResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        rendered: t.Optional(t.String({ description: 'The rendered HTML.\n' })),
      },
      {
        additionalProperties: false,
        example: { msg: '', rendered: '<p><strong>foo</strong></p>', result: 'success' },
      },
    ),
  ]),
  addReactionParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  addReactionBody: t.Object({
    emoji_name: t.String({
      example: 'octopus',
      description:
        "The target emoji's human-readable name.\n\nTo find an emoji's name, hover over a message to reveal\nthree icons on the right, then click the smiley face icon.\nImages of available reaction emojis appear. Hover over the\nemoji you want, and note that emoji's text name.\n",
    }),
    emoji_code: t.Optional(
      t.String({
        example: '1f419',
        description:
          'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\nFor most API clients, you won\'t need this, but it\'s important\nfor Zulip apps to handle rare corner cases when\nadding/removing votes on an emoji reaction added previously by\nanother user.\n\nIf the existing reaction was added when the Zulip server was\nusing a previous version of the emoji data mapping between\nUnicode codepoints and human-readable names, sending the\n`emoji_code` in the data for the original reaction allows the\nZulip server to correctly interpret your upvote as an upvote\nrather than a reaction with a "different" emoji.\n',
      }),
    ),
    reaction_type: t.Optional(
      t.String({
        example: 'unicode_emoji',
        description:
          'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nIf an API client is adding/removing a vote on an existing reaction,\nit should pass this parameter using the value the server provided\nfor the existing reaction for specificity. Supported values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: In Zulip 3.0 (feature level 2), this parameter became\noptional for [custom emoji](/help/custom-emoji);\npreviously, this endpoint assumed `unicode_emoji` if this\nparameter was not specified.\n',
      }),
    ),
  }),
  addReactionResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  removeReactionParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  removeReactionBody: t.Object({
    emoji_name: t.Optional(
      t.String({
        example: 'octopus',
        description:
          "The target emoji's human-readable name.\n\nTo find an emoji's name, hover over a message to reveal\nthree icons on the right, then click the smiley face icon.\nImages of available reaction emojis appear. Hover over the\nemoji you want, and note that emoji's text name.\n",
      }),
    ),
    emoji_code: t.Optional(
      t.String({
        example: '1f419',
        description:
          'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\nFor most API clients, you won\'t need this, but it\'s important\nfor Zulip apps to handle rare corner cases when\nadding/removing votes on an emoji reaction added previously by\nanother user.\n\nIf the existing reaction was added when the Zulip server was\nusing a previous version of the emoji data mapping between\nUnicode codepoints and human-readable names, sending the\n`emoji_code` in the data for the original reaction allows the\nZulip server to correctly interpret your upvote as an upvote\nrather than a reaction with a "different" emoji.\n',
      }),
    ),
    reaction_type: t.Optional(
      t.String({
        example: 'unicode_emoji',
        description:
          'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nIf an API client is adding/removing a vote on an existing reaction,\nit should pass this parameter using the value the server provided\nfor the existing reaction for specificity. Supported values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: In Zulip 3.0 (feature level 2), this parameter became\noptional for [custom emoji](/help/custom-emoji);\npreviously, this endpoint assumed `unicode_emoji` if this\nparameter was not specified.\n',
      }),
    ),
  }),
  removeReactionResponse400: t.Union([
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  getReadReceiptsParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  getReadReceiptsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        user_ids: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description:
              'An array of IDs of users who have marked the target message as\nread and whose read status is available to the current user.\n\nThe IDs of users who have disabled sending read receipts\n(`"send_read_receipts": false`) will never appear in the response,\nnor will the message\'s sender. Additionally, the IDs of any users\nwho have been muted by the current user or who have muted the\ncurrent user will not be included in the response.\n\nThe current user\'s ID will appear if they have marked the target\nmessage as read.\n\n**Changes**: Prior to Zulip 6.0 (feature level 143), the IDs of\nusers who have been muted by or have muted the current user were\nincluded in the response.\n',
          }),
        ),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', user_ids: [3, 7, 9] } },
    ),
  ]),
  getReadReceiptsResponse400: t.Intersect([InvalidMessageErrorSchema, t.Unknown()]),
  checkMessagesMatchNarrowQuery: t.Object({
    msg_ids: t.ArrayString(t.Integer({ maximum: 9007199254740991 })),
    narrow: t.ArrayString(t.Object({})),
  }),
  checkMessagesMatchNarrowResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        messages: t.Optional(
          t.Record(
            t.String(),
            t.Object(
              {
                match_content: t.Optional(
                  t.String({
                    description:
                      'HTML content of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included, wrapping the matches for the search keywords.\n',
                  }),
                ),
                match_subject: t.Optional(
                  t.String({
                    description:
                      'HTML-escaped topic of a queried message that matches the narrow. If the\nnarrow is a search narrow, `<span class="highlight">` elements\nwill be included wrapping the matches for the search keywords.\n',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  '`message_id`: The ID of the message that matches the narrow. No record will be returned\nfor queried messages that do not match the narrow.\n',
              },
            ),
            {
              description:
                'A dictionary with a key for each queried message that matches the narrow,\nwith message IDs as keys and search rendering data as values.\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          messages: {
            '31': {
              match_content:
                '<p><a href="http://foo.com" target="_blank" title="http://foo.com">http://foo.com</a></p>',
              match_subject: 'test_topic',
            },
          },
        },
      },
    ),
  ]),
  getMessageParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  getMessageQuery: t.Object({
    apply_markdown: t.Optional(t.Boolean({ default: true })),
    allow_empty_topic_name: t.Optional(t.Boolean({ default: false })),
  }),
  getMessageResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        raw_content: t.Optional(
          t.String({
            description:
              'The raw Markdown content of the message.\n\nSee the help center article on [message formatting](/help/format-your-message-using-markdown) for details on Zulip-flavored Markdown.\n\n**Deprecated** and to be removed once no longer required for\nlegacy clients. Modern clients should prefer passing\n`"apply_markdown": false` to request raw message content.\n',
            deprecated: true,
          }),
        ),
        message: t.Optional(
          t.Intersect(
            [
              MessagesBaseSchema,
              t.Object(
                {
                  avatar_url: t.Optional(t.Unknown()),
                  client: t.Optional(t.Unknown()),
                  content: t.Optional(t.Unknown()),
                  content_type: t.Optional(t.Unknown()),
                  display_recipient: t.Optional(t.Unknown()),
                  edit_history: t.Optional(t.Unknown()),
                  id: t.Optional(t.Unknown()),
                  is_me_message: t.Optional(t.Unknown()),
                  last_edit_timestamp: t.Optional(t.Unknown()),
                  last_moved_timestamp: t.Optional(t.Unknown()),
                  reactions: t.Optional(t.Unknown()),
                  recipient_id: t.Optional(t.Unknown()),
                  sender_email: t.Optional(t.Unknown()),
                  sender_full_name: t.Optional(t.Unknown()),
                  sender_id: t.Optional(t.Unknown()),
                  sender_realm_str: t.Optional(t.Unknown()),
                  stream_id: t.Optional(t.Unknown()),
                  subject: t.Optional(t.Unknown()),
                  submessages: t.Optional(t.Unknown()),
                  timestamp: t.Optional(t.Unknown()),
                  topic_links: t.Optional(t.Unknown()),
                  type: t.Optional(t.Unknown()),
                  flags: t.Optional(
                    t.Array(t.String(), {
                      description:
                        "The user's [message flags][message-flags] for the message.\n\n**Changes**: In Zulip 8.0 (feature level 224), the `wildcard_mentioned`\nflag was deprecated in favor of the `stream_wildcard_mentioned` and\n`topic_wildcard_mentioned` flags. The `wildcard_mentioned` flag exists\nfor backwards compatibility with older clients and equals\n`stream_wildcard_mentioned || topic_wildcard_mentioned`. Clients\nsupporting older server versions should treat this field as a previous\nname for the `stream_wildcard_mentioned` flag as topic wildcard mentions\nwere not available prior to this feature level.\n\n[message-flags]: /api/update-message-flags#available-flags\n",
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ],
            {
              description:
                'An object containing details of the message.\n\n**Changes**: New in Zulip 5.0 (feature level 120).\n',
            },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          raw_content: "**Don't** forget your towel!",
          result: 'success',
          msg: '',
          message: {
            subject: '',
            sender_realm_str: 'zulip',
            type: 'private',
            content:
              '<p>Security experts agree that relational algorithms are an interesting new topic in the field of networking, and scholars concur.</p>',
            flags: ['read'],
            id: 16,
            display_recipient: [
              {
                id: 4,
                is_mirror_dummy: false,
                email: 'hamlet@zulip.com',
                full_name: 'King Hamlet',
              },
              { id: 5, is_mirror_dummy: false, email: 'iago@zulip.com', full_name: 'Iago' },
              {
                id: 8,
                is_mirror_dummy: false,
                email: 'prospero@zulip.com',
                full_name: 'Prospero from The Tempest',
              },
            ],
            content_type: 'text/html',
            is_me_message: false,
            timestamp: 1527921326,
            sender_id: 4,
            sender_full_name: 'King Hamlet',
            recipient_id: 27,
            topic_links: [],
            client: 'ZulipDataImport',
            avatar_url:
              'https://secure.gravatar.com/avatar/6d8cad0fd00256e7b40691d27ddfd466?d=identicon&version=1',
            submessages: [],
            sender_email: 'hamlet@zulip.com',
            reactions: [],
          },
        },
      },
    ),
  ]),
  getMessageResponse400: t.Intersect([InvalidMessageErrorSchema, t.Unknown()]),
  deleteMessageParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteMessageResponse400: t.Union([
    t.Intersect([InvalidMessageErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  updateMessageParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateMessageBody: t.Object({
    topic: t.Optional(
      t.String({
        example: 'Castle',
        description:
          'The topic to move the message(s) to, to request changing the topic.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length\n\nShould only be sent when changing the topic, and will throw an error\nif the target message is not a channel message.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\nYou can [resolve topics](/help/resolve-a-topic) by editing the topic to\n`✔ {original_topic}` with the `propagate_mode` parameter set to\n`"change_all"`. The empty string topic cannot be marked as resolved.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n\nNew in Zulip 2.0.0. Previous Zulip releases encoded this as `subject`,\nwhich is currently a deprecated alias.\n',
      }),
    ),
    propagate_mode: t.Optional(
      t.UnionEnum(['change_one', 'change_later', 'change_all'], {
        example: 'change_all',
        description:
          'Which message(s) should be edited:\n\n- `"change_later"`: The target message and all following messages.\n- `"change_one"`: Only the target message.\n- `"change_all"`: All messages in this topic.\n\nOnly the default value of `"change_one"` is valid when editing\nonly the content of a message.\n\nThis parameter determines both which messages get moved and also whether\nclients that are currently narrowed to the topic containing the message\nshould navigate or adjust their compose box recipient to point to the\npost-edit channel/topic.\n',
        default: 'change_one',
      }),
    ),
    send_notification_to_old_thread: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether to send an automated message to the old topic to\nnotify users where the messages were moved to.\n\n**Changes**: Before Zulip 6.0 (feature level 152), this parameter\nhad a default of `true` and was ignored unless the channel was changed.\n\nNew in Zulip 3.0 (feature level 9).\n',
        default: false,
      }),
    ),
    send_notification_to_new_thread: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether to send an automated message to the new topic to\nnotify users where the messages came from.\n\nIf the move is just [resolving/unresolving a topic](/help/resolve-a-topic),\nthis parameter will not trigger an additional notification.\n\n**Changes**: Before Zulip 6.0 (feature level 152), this parameter\nwas ignored unless the channel was changed.\n\nNew in Zulip 3.0 (feature level 9).\n',
        default: true,
      }),
    ),
    content: t.Optional(
      t.String({
        example: 'Hello',
        description:
          "The updated content of the target message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n\nNote that a message's content and channel cannot be changed at the\nsame time, so sending both `content` and `stream_id` parameters will\nthrow an error.\n",
      }),
    ),
    prev_content_sha256: t.Optional(
      t.String({
        example: '6ae8a75555209fd6c44157c0aed8016e763ff435a19cf186f76863140143ff72',
        description:
          "An optional SHA-256 hash of the previous raw content of the message\nthat the client has at the time of the request.\n\nIf provided, the server will return an error if it does not match the\nSHA-256 hash of the message's content stored in the database.\n\nClients can use this feature to prevent races where multiple clients\nsave conflicting edits to a message.\n\n**Changes**: New in Zulip 11.0 (feature level 379).\n",
      }),
    ),
    stream_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 43,
        description:
          "The channel ID to move the message(s) to, to request moving\nmessages to another channel.\n\nShould only be sent when changing the channel. Will throw an error\nif the target message is not a channel message.\n\nNote that a message's content and channel cannot be changed at the\nsame time, so sending both `content` and `stream_id` parameters will\nthrow an error.\n\n**Changes**: Prior to Zulip 13.0 (feature level 509), passing the channel\nID that the target message is currently in was processed as a successful\nchannel move, even if the target message was not moved (i.e., neither its\nchannel nor topic were changed).\n\nNew in Zulip 3.0 (feature level 1).\n",
      }),
    ),
  }),
  updateMessageResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        detached_uploads: t.Optional(
          t.Array(AttachmentSchema, {
            description:
              'Details on all files uploaded by the acting user whose only references\nwere removed when editing this message. Clients should ask the acting user\nif they wish to delete the uploaded files returned in this response,\nwhich might otherwise remain visible only in message edit history.\n\nNote that [access to message edit history][edit-history-access]\nis configurable; this detail may be important in presenting the\nquestion clearly to users.\n\nNew in Zulip 10.0 (feature level 285).\n\n[edit-history-access]: /help/restrict-message-edit-history-access\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          detached_uploads: [
            {
              id: 3,
              name: '1253601-1.jpg',
              path_id: '2/5d/BD5NRptFxPDKY3RUKwhhup8r/1253601-1.jpg',
              size: 1339060,
              create_time: 1687984706,
              message_ids: [],
            },
          ],
        },
      },
    ),
  ]),
  updateMessageResponse400: t.Union([
    t.Intersect([
      CodedErrorSchema,
      t.Object(
        {
          msg: t.Optional(
            t.UnionEnum(
              [
                'Your organization has turned off message editing',
                "You don't have permission to edit this message",
                'The time limit for editing this message has past',
                'Nothing to change',
                "Topic can't be empty",
              ],
              { default: undefined },
            ),
          ),
        },
        {
          example: {
            code: 'BAD_REQUEST',
            msg: "You don't have permission to edit this message",
            result: 'error',
          },
          description:
            "A typical JSON response for when one doesn't have the permission to\nedit a particular message:\n",
        },
      ),
    ]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  reportMessageParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  reportMessageBody: t.Object({
    report_type: t.String({
      example: 'harassment',
      description:
        'The reason that best describes why the current user is reporting the\ntarget message for moderation.\n\nMust be one of the `key` values in the `server_report_message_types`\nfield in the [`POST /register`](/api/register-queue) response.\n\n**Changes**: Prior to Zulip 12.0 (feature level 435), the allowed\nvalues for this parameter were limited to: `"harassment"`,\n`"inappropriate"`, `"norms"`, `"other"`, `"spam"`.\n',
    }),
    description: t.Optional(
      t.String({
        example: 'This message insults and mocks Frodo, which is against the code of conduct.',
        description:
          'A short description with additional context about why the current user\nis reporting the target message for moderation.\n\nClients should limit this string to 1000 Unicode code points.\n\nIf the `report_type` parameter is `"other"`, this parameter is required,\nand its value cannot be an empty string.\n',
      }),
    ),
  }),
  reportMessageResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
  setTypingStatusForMessageEditParams: t.Object({
    message_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  setTypingStatusForMessageEditBody: t.Object({
    op: t.UnionEnum(['start', 'stop'], {
      example: 'start',
      description: 'Whether the user has started (`"start"`) or stopped (`"stop"`) editing.\n',
      default: undefined,
    }),
  }),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
