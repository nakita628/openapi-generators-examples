import { t, type UnwrapSchema } from 'elysia'
import {
  CodedErrorSchema,
  JsonSuccessBaseSchema,
  NonExistingChannelIdErrorSchema,
  ScheduledMessageSchema,
} from '../../components/schemas'

export const ScheduledMessagesModel = {
  getScheduledMessagesResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        scheduled_messages: t.Optional(
          t.Array(ScheduledMessageSchema, {
            description:
              "Returns all of the current user's undelivered scheduled\nmessages, ordered by `scheduled_delivery_timestamp`\n(ascending).\n",
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          scheduled_messages: [
            {
              scheduled_message_id: 27,
              to: 14,
              type: 'stream',
              content: 'Hi',
              rendered_content: '<p>Hi</p>',
              topic: 'Introduction',
              scheduled_delivery_timestamp: 1681662420,
              failed: false,
            },
          ],
        },
      },
    ),
  ]),
  createScheduledMessageBody: t.Object({
    type: t.UnionEnum(['direct', 'channel', 'stream', 'private'], {
      example: 'direct',
      description:
        'The type of scheduled message to be sent. `"direct"` for a direct\nmessage and `"stream"` or `"channel"` for a channel message.\n\nNote that, while `"private"` is supported for scheduling direct\nmessages, clients are encouraged to use to the modern convention of\n`"direct"` to indicate this message type, because support for\n`"private"` may eventually be removed.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to indicate the type of a channel\nmessage.\n',
      default: undefined,
    }),
    to: t.Union(
      [t.Integer({ maximum: 9007199254740991 }), t.Array(t.Integer({ maximum: 9007199254740991 }))],
      {
        example: [9, 10],
        description:
          "The scheduled message's tentative target audience.\n\nFor channel messages, the integer ID of the channel.\nFor direct messages, a list containing integer user IDs.\n",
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
          'The topic of the message. Only required for channel messages\n(`"type": "stream"` or `"type": "channel"`), ignored otherwise.\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
      }),
    ),
    scheduled_delivery_timestamp: t.Integer({
      maximum: 9007199254740991,
      example: 3165826990,
      description: 'The UNIX timestamp for when the message will be sent,\nin UTC seconds.\n',
    }),
    read_by_sender: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Whether the message should be initially marked read by its\nsender. If unspecified, the server uses a heuristic based\non the client name and the recipient.\n\n**Changes**: New in Zulip 8.0 (feature level 236).\n',
      }),
    ),
  }),
  createScheduledMessageResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        scheduled_message_id: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The unique ID of the scheduled message.\n\nThis is different from the unique ID that the message will have\nafter it is sent.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: { msg: '', scheduled_message_id: 42, result: 'success' },
      },
    ),
  ]),
  createScheduledMessageResponse400: t.Union([
    t.Intersect([NonExistingChannelIdErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  deleteScheduledMessageParams: t.Object({
    scheduled_message_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteScheduledMessageResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
  updateScheduledMessageParams: t.Object({
    scheduled_message_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateScheduledMessageBody: t.Object({
    type: t.Optional(
      t.UnionEnum(['direct', 'channel', 'stream', 'private'], {
        example: 'stream',
        description:
          'The type of scheduled message to be sent. `"direct"` for a direct\nmessage and `"stream"` or `"channel"` for a channel message.\n\nWhen updating the type of the scheduled message, the `to` parameter\nis required. And, if updating the type of the scheduled message to\n`"stream"`/`"channel"`, then the `topic` parameter is also required.\n\nNote that, while `"private"` is supported for scheduling direct\nmessages, clients are encouraged to use to the modern convention of\n`"direct"` to indicate this message type, because support for\n`"private"` may eventually be removed.\n\n**Changes**: In Zulip 9.0 (feature level 248), `"channel"` was added as\nan additional value for this parameter to indicate the type of a channel\nmessage.\n',
        default: undefined,
      }),
    ),
    to: t.Optional(
      t.Union(
        [
          t.Integer({ maximum: 9007199254740991 }),
          t.Array(t.Integer({ maximum: 9007199254740991 })),
        ],
        {
          example: 11,
          description:
            "The scheduled message's tentative target audience.\n\nFor channel messages, the integer ID of the channel.\nFor direct messages, a list containing integer user IDs.\n\nRequired when updating the `type` of the scheduled message.\n",
        },
      ),
    ),
    content: t.Optional(
      t.String({
        example: 'Hello',
        description:
          'The updated content of the scheduled message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n',
      }),
    ),
    topic: t.Optional(
      t.String({
        example: 'Castle',
        description:
          'The updated topic of the scheduled message.\n\nRequired when updating the `type` of the scheduled message to\n`"stream"` or `"channel"`. Ignored when the existing or updated\n`type` of the scheduled message is `"direct"` (or `"private"`).\n\nClients should use the `max_topic_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum topic length.\n\nNote: When `"(no topic)"` or the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\nWhen [topics are required](/help/require-topics), this parameter can\'t\nbe `"(no topic)"`, an empty string, or the value of `realm_empty_topic_display_name`.\n\n**Changes**: Before Zulip 10.0 (feature level 370), `"(no topic)"`\nwas not interpreted as an empty string.\n\nBefore Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
      }),
    ),
    scheduled_delivery_timestamp: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3165826990,
        description:
          'The UNIX timestamp for when the message will be sent,\nin UTC seconds.\n\nRequired when updating a scheduled message that the server\nhas already tried and failed to send. This state is indicated\nwith `"failed": true` in `scheduled_messages` objects; see\nresponse description at\n[`GET /scheduled_messages`](/api/get-scheduled-messages#response).\n',
      }),
    ),
  }),
  updateScheduledMessageResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
      },
      { additionalProperties: false, example: { result: 'success', msg: '' } },
    ),
  ]),
  updateScheduledMessageResponse400: t.Union([
    t.Intersect([NonExistingChannelIdErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  updateScheduledMessageResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type ScheduledMessagesModel = {
  [k in keyof typeof ScheduledMessagesModel]: UnwrapSchema<(typeof ScheduledMessagesModel)[k]>
}
