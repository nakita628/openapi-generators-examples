import { t, type UnwrapSchema } from 'elysia'
import { CodedErrorSchema, JsonSuccessBaseSchema } from '../../components/schemas'

export const ChannelsModel = {
  createChannelBody: t.Object({
    name: t.String({
      example: 'music',
      description:
        'The name of the new channel.\n\nClients should use the `max_stream_name_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum channel name length.\n',
    }),
    description: t.Optional(
      t.String({
        example: 'Channel for discussing all things music!',
        description:
          'The [description](/help/change-the-channel-description)\nto use for the new channel being created, in text/markdown format.\n\nClients should use the `max_stream_description_length` returned\nby the [`POST /register`](/api/register-queue) endpoint to\ndetermine the maximum channel description length.\n',
      }),
    ),
    subscribers: t.ArrayQuery(t.Integer({ maximum: 9007199254740991 }), {
      example: [17, 12],
      description: 'A list of user IDs of the users to be subscribed to the new channel.\n',
    }),
    announce: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "This determines whether [notification bot](/help/configure-automated-notices)\nwill send an announcement about the new channel's creation.\n",
        default: false,
      }),
    ),
    invite_only: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'This parameter and the ones that follow are used to request an initial\nconfiguration of the new channel.\n\nThis parameter determines whether the newly created channel will be\na [private channel](/help/channel-permissions#private-channels).\n',
        default: false,
      }),
    ),
    is_web_public: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "This parameter determines whether the newly created channel will be\na web-public channel.\n\nNote that creating web-public channels requires the\n`WEB_PUBLIC_STREAMS_ENABLED` [server setting][server-settings]\nto be enabled on the Zulip server in question, the organization\nto have enabled the `enable_spectator_access` realm setting, and\nthe current user to have permission under the organization's\n`can_create_web_public_channel_group` realm setting.\n\n[server-settings]: https://zulip.readthedocs.io/en/stable/production/settings.html\n",
        default: false,
      }),
    ),
    is_default_stream: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'This parameter determines whether the newly created channel will be\nadded as a [default channel][default-channels] for new users joining\nthe organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
        default: false,
      }),
    ),
    folder_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'This parameter adds the newly created channel to the specified\n[channel folder](/help/channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
      }),
    ),
    topics_policy: t.Optional(
      t.UnionEnum(['inherit', 'allow_empty_topic', 'disable_empty_topic', 'empty_topic_only'], {
        example: 'inherit',
        description:
          'Whether [named topics](/help/introduction-to-topics) and the empty\ntopic (i.e., ["general chat" topic](/help/general-chat-topic))\nare enabled in this channel.\n\n- `"inherit"`: Messages can be sent to named topics in this channel,\n  and the [organization-level `realm_topics_policy`][realm-topics-policy]\n  is used for whether messages can be sent to the empty topic in this\n  channel.\n- `"allow_empty_topic"`: Messages can be sent to both named topics and\n  the empty topic in this channel.\n- `"disable_empty_topic"`: Messages can be sent to named topics in this\n  channel, but the empty topic is disabled.\n- `"empty_topic_only"`: Messages can be sent to the empty topic in this\n  channel, but named topics are disabled. See ["general chat"\n  channels](/help/general-chat-channels).\n\nThe `"empty_topic_only"` policy can only be set if all existing messages\nin the channel are already in the empty topic.\n\nWhen creating a new channel, if the `topics_policy` is not specified, the\n`"inherit"` option will be set.\n\n**Changes**: In Zulip 11.0 (feature level 404), the `"empty_topic_only"`\noption was added.\n\nNew in Zulip 11.0 (feature level 392).\n\n[realm-topics-policy]: /help/require-topics#set-the-default-general-chat-topic-configuration\n',
        default: undefined,
      }),
    ),
    history_public_to_subscribers: t.Optional(
      t.BooleanString({
        example: false,
        description:
          "Whether the channel's message history should be available to\nnewly subscribed members, or users can only access messages\nthey actually received while subscribed to the channel.\n\nCorresponds to the shared history option for\n[private channels](/help/channel-permissions#private-channels).\n",
      }),
    ),
    message_retention_days: t.Optional(
      t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })], {
        example: '20',
        description:
          'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
      }),
    ),
    can_add_subscribers_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_create_topic_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_delete_any_message_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_delete_own_message_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_remove_subscribers_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_administer_channel_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_move_messages_out_of_channel_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_move_messages_within_channel_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_send_message_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_subscribe_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    can_resolve_topics_group: t.Optional(
      t.Intersect([
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description: 'The ID of the [user group](/help/user-groups) with this permission.\n',
          }),
          t.Object(
            {
              direct_members: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
                }),
              ),
              direct_subgroups: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'The list of IDs of the groups in the collection of users with this permission.\n',
                }),
              ),
            },
            { additionalProperties: false, description: 'An object with these fields:\n' },
          ),
        ]),
        t.Unknown(),
      ]),
    ),
    default_push_notifications: t.Optional(
      t.BooleanString({
        example: true,
        description:
          "Whether mobile push notifications will be enabled by default when a\nuser first subscribes to this channel, potentially overriding the\nuser's [default mobile notification\nsetting](/help/channel-notifications#configure-default-notifications-for-all-channels)\nfor channel messages.\n\nBecause this default is applied only the first time a user\nsubscribes, unsubscribing and resubscribing a user does not reset\ntheir preference to this channel default.\n\nOnly organization administrators can set or modify this value.\n\n**Changes**: New in Zulip 13.0 (feature level 507).\n",
      }),
    ),
  }),
  createChannelResponse200: t.Intersect(
    [
      JsonSuccessBaseSchema,
      t.Object(
        {
          result: t.Optional(t.Unknown()),
          msg: t.Optional(t.Unknown()),
          ignored_parameters_unsupported: t.Optional(t.Unknown()),
          id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID of the newly created channel.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ],
    { example: { result: 'success', msg: '', id: 50 } },
  ),
  createChannelResponse409: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
