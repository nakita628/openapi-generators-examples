import { t, type UnwrapSchema } from 'elysia'
import {
  BasicChannelSchema,
  BasicChannelBaseSchema,
  CodedErrorSchema,
  GroupSettingValueUpdateSchema,
  InvalidChannelErrorSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'

export const StreamsModel = {
  getSubscribersParams: t.Object({ stream_id: t.Integer({ maximum: 9007199254740991 }) }),
  getSubscribersResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        subscribers: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description:
              'A list containing the IDs of all active users who are subscribed\nto the channel.\n',
          }),
        ),
      },
      {
        additionalProperties: false,
        example: { result: 'success', msg: '', subscribers: [11, 26] },
      },
    ),
  ]),
  getSubscribersResponse400: t.Intersect([InvalidChannelErrorSchema, t.Unknown()]),
  getStreamsQuery: t.Object({
    include_public: t.Optional(t.Boolean({ default: true })),
    include_web_public: t.Optional(t.Boolean({ default: false })),
    include_subscribed: t.Optional(t.Boolean({ default: true })),
    exclude_archived: t.Optional(t.Boolean({ default: true })),
    include_all_active: t.Optional(t.Boolean({ default: false })),
    include_all: t.Optional(t.Boolean({ default: false })),
    include_default: t.Optional(t.Boolean({ default: false })),
    include_owner_subscribed: t.Optional(t.Boolean({ default: false })),
    include_can_access_content: t.Optional(t.Boolean({ default: false })),
  }),
  getStreamsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        streams: t.Optional(
          t.Array(
            t.Intersect([
              BasicChannelBaseSchema,
              t.Object(
                {
                  stream_id: t.Unknown(),
                  name: t.Unknown(),
                  is_archived: t.Unknown(),
                  description: t.Unknown(),
                  date_created: t.Unknown(),
                  creator_id: t.Unknown(),
                  invite_only: t.Unknown(),
                  rendered_description: t.Unknown(),
                  is_web_public: t.Unknown(),
                  stream_post_policy: t.Unknown(),
                  message_retention_days: t.Unknown(),
                  default_push_notifications: t.Unknown(),
                  history_public_to_subscribers: t.Unknown(),
                  topics_policy: t.Optional(t.Unknown()),
                  first_message_id: t.Unknown(),
                  folder_id: t.Unknown(),
                  is_recently_active: t.Unknown(),
                  is_announcement_only: t.Unknown(),
                  can_add_subscribers_group: t.Optional(t.Unknown()),
                  can_remove_subscribers_group: t.Unknown(),
                  can_administer_channel_group: t.Optional(t.Unknown()),
                  can_delete_any_message_group: t.Optional(t.Unknown()),
                  can_delete_own_message_group: t.Optional(t.Unknown()),
                  can_move_messages_out_of_channel_group: t.Optional(t.Unknown()),
                  can_move_messages_within_channel_group: t.Optional(t.Unknown()),
                  can_send_message_group: t.Optional(t.Unknown()),
                  can_resolve_topics_group: t.Optional(t.Unknown()),
                  can_subscribe_group: t.Unknown(),
                  can_create_topic_group: t.Optional(t.Unknown()),
                  subscriber_count: t.Unknown(),
                  stream_weekly_traffic: t.Union([
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously,\nthis statistic was available only in subscription objects.\n',
                    }),
                    t.Null(),
                  ]),
                  is_default: t.Optional(
                    t.Boolean({
                      description:
                        'Only present when [`include_default`][include_default]\nparameter is `true`.\n\nWhether the given channel is a\n[default channel](/help/set-default-channels-for-new-users).\n\n[include_default]: /api/get-streams#parameter-include_default\n',
                    }),
                  ),
                },
                { additionalProperties: false },
              ),
            ]),
            { description: 'A list of channel objects with details on the requested channels.\n' },
          ),
        ),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          streams: [
            {
              can_add_subscribers_group: 10,
              can_remove_subscribers_group: 10,
              can_subscribe_group: 10,
              creator_id: null,
              date_created: 1691057093,
              description: 'A private channel',
              first_message_id: 18,
              folder_id: 1,
              is_recently_active: true,
              history_public_to_subscribers: false,
              invite_only: true,
              is_announcement_only: false,
              is_archived: false,
              is_default: false,
              is_web_public: false,
              message_retention_days: null,
              default_push_notifications: false,
              name: 'management',
              rendered_description: '<p>A private channel</p>',
              stream_id: 2,
              stream_post_policy: 1,
              stream_weekly_traffic: null,
              subscriber_count: 20,
            },
            {
              can_add_subscribers_group: 9,
              can_remove_subscribers_group: 9,
              can_subscribe_group: 10,
              creator_id: 12,
              date_created: 1691057093,
              description: 'A default public channel',
              first_message_id: 21,
              folder_id: null,
              is_recently_active: true,
              history_public_to_subscribers: true,
              invite_only: false,
              is_announcement_only: false,
              is_archived: false,
              is_default: true,
              is_web_public: false,
              message_retention_days: null,
              default_push_notifications: false,
              name: 'welcome',
              rendered_description: '<p>A default public channel</p>',
              stream_id: 1,
              stream_post_policy: 1,
              stream_weekly_traffic: null,
              subscriber_count: 10,
            },
          ],
        },
      },
    ),
  ]),
  getStreamByIdParams: t.Object({ stream_id: t.Integer({ maximum: 9007199254740991 }) }),
  getStreamByIdResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        stream: t.Optional(BasicChannelSchema),
      },
      {
        additionalProperties: false,
        example: {
          msg: '',
          result: 'success',
          stream: {
            description: 'A Scandinavian country',
            first_message_id: 1,
            folder_id: 1,
            is_recently_active: true,
            history_public_to_subscribers: true,
            date_created: 1691057093,
            creator_id: null,
            invite_only: false,
            is_announcement_only: false,
            is_archived: false,
            is_web_public: false,
            message_retention_days: null,
            default_push_notifications: false,
            name: 'Denmark',
            rendered_description: '<p>A Scandinavian country</p>',
            stream_id: 7,
            stream_post_policy: 1,
            can_add_subscribers_group: 2,
            can_remove_subscribers_group: 2,
            can_subscribe_group: 2,
            stream_weekly_traffic: null,
            subscriber_count: 12,
          },
        },
      },
    ),
  ]),
  getStreamByIdResponse400: t.Intersect([InvalidChannelErrorSchema, t.Unknown()]),
  archiveStreamParams: t.Object({ stream_id: t.Integer({ maximum: 9007199254740991 }) }),
  archiveStreamResponse400: t.Intersect([InvalidChannelErrorSchema, t.Unknown()]),
  updateStreamParams: t.Object({ stream_id: t.Integer({ maximum: 9007199254740991 }) }),
  updateStreamBody: t.Object({
    description: t.Optional(
      t.String({
        example: 'Discuss Italian history and travel destinations.',
        description:
          'The new [description](/help/change-the-channel-description) for\nthe channel, in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should use the `max_stream_description_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to\ndetermine the maximum channel description length.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 4.0 (feature level 64).\n',
      }),
    ),
    new_name: t.Optional(
      t.String({
        example: 'Italy',
        description:
          'The new name for the channel.\n\nClients should use the `max_stream_name_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel name length.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 4.0 (feature level 64).\n',
      }),
    ),
    is_private: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Change whether the channel is a private channel.\n',
      }),
    ),
    is_web_public: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Change whether the channel is a web-public channel.\n\nNote that creating web-public channels requires the\n`WEB_PUBLIC_STREAMS_ENABLED` [server setting][server-settings]\nto be enabled on the Zulip server in question, the organization\nto have enabled the `enable_spectator_access` realm setting, and\nthe current use to have permission under the organization's\n`can_create_web_public_channel_group` realm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n\n**Changes**: New in Zulip 5.0 (feature level 98).\n",
      }),
    ),
    history_public_to_subscribers: t.Optional(
      t.BooleanString({
        example: false,
        description:
          "Whether the channel's message history should be available to\nnewly subscribed members, or users can only access messages\nthey actually received while subscribed to the channel.\n\nCorresponds to the shared history option for\n[private channels](/help/channel-permissions#private-channels).\n\nIt's an error for this parameter to be false for a public or\nweb-public channel and when is_private is false.\n\nThis can only be `false` if `can_create_topic_group` for the channel\nis the `role:everyone` [system group][system-groups].\n\n**Changes**: Before Zulip 6.0 (feature level 136), `history_public_to_subscribers`\nwas silently ignored unless the request also contained either `is_private` or\n`is_web_public`.\n\n[system-groups]: /api/group-setting-values#system-groups\n",
      }),
    ),
    is_default_stream: t.Optional(
      t.BooleanString({
        example: false,
        description:
          'Add or remove the channel as a [default channel][default-channel]\nfor new users joining the organization.\n\n[default-channel]: /help/set-default-channels-for-new-users\n\n**Changes**: New in Zulip 8.0 (feature level 200). Previously, default channel status\ncould only be changed using the [dedicated API endpoint](/api/add-default-stream).\n',
      }),
    ),
    message_retention_days: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
        example: '20',
        description:
          'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
      }),
    ),
    default_push_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Whether mobile push notifications will be enabled by default when a\nuser first subscribes to this channel, potentially overriding the\nuser's [default mobile notification\nsetting](/help/channel-notifications#configure-default-notifications-for-all-channels)\nfor channel messages.\n\nBecause this default is applied only the first time a user\nsubscribes, unsubscribing and resubscribing a user does not reset\ntheir preference to this channel default.\n\nOnly organization administrators can set or modify this value.\n\n**Changes**: New in Zulip 13.0 (feature level 507).\n",
      }),
    ),
    is_archived: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'A boolean indicating whether the channel is\n[archived](/help/archive-a-channel) or\nunarchived. Currently only allows unarchiving\npreviously archived channels.\n\n**Changes**: New in Zulip 11.0 (feature level 388).\n',
      }),
    ),
    folder_id: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description:
                  'ID of the new [channel folder](/help/channel-folders) to which the\nchannel should belong.\n\nA `null` value indicates the user wants to remove the channel from its\ncurrent channel folder.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    topics_policy: t.Optional(
      t.UnionEnum(['inherit', 'allow_empty_topic', 'disable_empty_topic', 'empty_topic_only'], {
        example: 'inherit',
        description:
          'Whether [named topics](/help/introduction-to-topics) and the empty\ntopic (i.e., ["general chat" topic](/help/general-chat-topic))\nare enabled in this channel.\n\n- `"inherit"`: Messages can be sent to named topics in this channel,\n  and the [organization-level `realm_topics_policy`][realm-topics-policy]\n  is used for whether messages can be sent to the empty topic in this\n  channel.\n- `"allow_empty_topic"`: Messages can be sent to both named topics and\n  the empty topic in this channel.\n- `"disable_empty_topic"`: Messages can be sent to named topics in this\n  channel, but the empty topic is disabled.\n- `"empty_topic_only"`: Messages can be sent to the empty topic in this\n  channel, but named topics are disabled. See ["general chat"\n  channels](/help/general-chat-channels).\n\nThe `"empty_topic_only"` policy can only be set if all existing messages\nin the channel are already in the empty topic.\n\nWhen creating a new channel, if the `topics_policy` is not specified, the\n`"inherit"` option will be set.\n\n**Changes**: In Zulip 11.0 (feature level 404), the `"empty_topic_only"`\noption was added.\n\nNew in Zulip 11.0 (feature level 392).\n\n[realm-topics-policy]: /help/require-topics#set-the-default-general-chat-topic-configuration\n',
        default: undefined,
      }),
    ),
    can_add_subscribers_group: t.Optional(
      t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema]),
    ),
    can_remove_subscribers_group: t.Optional(
      t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema]),
    ),
    can_administer_channel_group: t.Optional(
      t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema]),
    ),
    can_delete_any_message_group: t.Optional(
      t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema]),
    ),
    can_delete_own_message_group: t.Optional(
      t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema]),
    ),
    can_move_messages_out_of_channel_group: t.Optional(
      t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema]),
    ),
    can_move_messages_within_channel_group: t.Optional(
      t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema]),
    ),
    can_send_message_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    can_subscribe_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    can_resolve_topics_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
    can_create_topic_group: t.Optional(t.Intersect([t.Unknown(), GroupSettingValueUpdateSchema])),
  }),
  updateStreamResponse400: t.Union([
    t.Intersect([InvalidChannelErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
    t.Intersect([CodedErrorSchema, t.Unknown()]),
  ]),
  getStreamEmailAddressParams: t.Object({ stream_id: t.Integer({ maximum: 9007199254740991 }) }),
  getStreamEmailAddressQuery: t.Object({
    sender_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getStreamEmailAddressResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        email: t.Optional(t.String({ description: 'Email address of the channel.\n' })),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          email: 'test.af64447e9e39374841063747ade8e6b0.show-sender@testserver',
        },
      },
    ),
  ]),
  getStreamEmailAddressResponse400: t.Intersect([InvalidChannelErrorSchema, t.Unknown()]),
  deleteTopicParams: t.Object({ stream_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteTopicBody: t.Object({
    topic_name: t.String({
      example: 'new coffee machine',
      description:
        'The name of the topic to delete.\n\nNote: When the value of `realm_empty_topic_display_name` found in\nthe [POST /register](/api/register-queue) response is used for this\nparameter, it is interpreted as an empty string.\n\n**Changes**: Before Zulip 10.0 (feature level 334), empty string\nwas not a valid topic name for channel messages.\n',
    }),
  }),
  deleteTopicResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        ignored_parameters_unsupported: t.Optional(t.Unknown()),
        complete: t.Boolean({
          description:
            'Whether all unread messages were marked as read.\n\nWill be `false` if the request successfully marked\nsome, but not all, messages as read.\n',
        }),
      },
      { additionalProperties: false, example: { msg: '', result: 'success', complete: true } },
    ),
  ]),
  deleteTopicResponse400: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type StreamsModel = {
  [k in keyof typeof StreamsModel]: UnwrapSchema<(typeof StreamsModel)[k]>
}
