import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IgnoredParametersUnsupportedSchema = type('string[]')
  .describe(
    'An array of any parameters sent in the request that are not\nsupported by the endpoint.\n\nSee [error handling](/api/rest-error-handling#ignored-parameters) documentation\nfor details on this and its change history.\n',
  )
  .configure({ ref: 'IgnoredParametersUnsupported' })

export type IgnoredParametersUnsupported = typeof IgnoredParametersUnsupportedSchema.infer

export const EventIdSchemaSchema = type('number.integer')
  .describe('The ID of the event. Events appear in increasing order but may not be consecutive.\n')
  .configure({ ref: 'EventIdSchema' })

export type EventIdSchema = typeof EventIdSchemaSchema.infer

export const EventTypeSchemaSchema = type('string')
  .describe(
    "The event's type, relevant both for client-side dispatch and server-side\nfiltering by event type in [POST /register](/api/register-queue).\n",
  )
  .configure({ ref: 'EventTypeSchema' })

export type EventTypeSchema = typeof EventTypeSchemaSchema.infer

export const AnchorSchema = type('string').configure({ ref: 'Anchor' })

export type Anchor = typeof AnchorSchema.infer

export const AttachmentSchema = type({
  'id?': type('number.integer').describe('The unique ID for the attachment.\n'),
  'name?': type('string').describe('Name of the uploaded file.\n'),
  'path_id?': type('string').describe(
    'A representation of the path of the file within the\nrepository of user-uploaded files. If the `path_id` of a\nfile is `{realm_id}/ab/cdef/temp_file.py`, its URL will be:\n`{server_url}/user_uploads/{realm_id}/ab/cdef/temp_file.py`.\n',
  ),
  'size?': type('number.integer').describe('Size of the file in bytes.\n'),
  'create_time?': type('number.integer').describe(
    'Time when the attachment was uploaded as a UNIX timestamp.\n\n**Changes**: Before Zulip 12.0 (feature level 443), this value\nwas milliseconds since the epoch, not seconds.\n\nChanged in Zulip 3.0 (feature level 22). This field was\npreviously a floating point number.\n',
  ),
  'message_ids?': type('number.integer[]').describe(
    'Array containing the IDs of messages that reference this\n[uploaded file](/api/upload-file). This includes messages\nsent by any user in the Zulip organization who sent a\nmessage containing a link to the uploaded file.\n\n**Changes**: In Zulip 12.0 (feature level 472), this\nreplaced the previous `messages` field, which was an array\nof objects containing both `id` and `date_sent` properties.\n',
  ),
  '+': 'reject',
})
  .describe('Dictionary containing details of a file uploaded by a user.\n')
  .configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const DefaultPushNotificationsSchema = type('boolean')
  .describe(
    "Whether mobile push notifications will be enabled by default when a\nuser first subscribes to this channel, potentially overriding the\nuser's [default mobile notification\nsetting](/help/channel-notifications#configure-default-notifications-for-all-channels)\nfor channel messages.\n\nBecause this default is applied only the first time a user\nsubscribes, unsubscribing and resubscribing a user does not reset\ntheir preference to this channel default.\n\nOnly organization administrators can set or modify this value.\n\n**Changes**: New in Zulip 13.0 (feature level 507).\n",
  )
  .configure({ ref: 'DefaultPushNotifications' })

export type DefaultPushNotifications = typeof DefaultPushNotificationsSchema.infer

export const TopicsPolicySchema = type(
  "'inherit' | 'allow_empty_topic' | 'disable_empty_topic' | 'empty_topic_only'",
)
  .describe(
    'Whether [named topics](/help/introduction-to-topics) and the empty\ntopic (i.e., ["general chat" topic](/help/general-chat-topic))\nare enabled in this channel.\n\n- `"inherit"`: Messages can be sent to named topics in this channel,\n  and the [organization-level `realm_topics_policy`][realm-topics-policy]\n  is used for whether messages can be sent to the empty topic in this\n  channel.\n- `"allow_empty_topic"`: Messages can be sent to both named topics and\n  the empty topic in this channel.\n- `"disable_empty_topic"`: Messages can be sent to named topics in this\n  channel, but the empty topic is disabled.\n- `"empty_topic_only"`: Messages can be sent to the empty topic in this\n  channel, but named topics are disabled. See ["general chat"\n  channels](/help/general-chat-channels).\n\nThe `"empty_topic_only"` policy can only be set if all existing messages\nin the channel are already in the empty topic.\n\nWhen creating a new channel, if the `topics_policy` is not specified, the\n`"inherit"` option will be set.\n\n**Changes**: In Zulip 11.0 (feature level 404), the `"empty_topic_only"`\noption was added.\n\nNew in Zulip 11.0 (feature level 392).\n\n[realm-topics-policy]: /help/require-topics#set-the-default-general-chat-topic-configuration\n',
  )
  .configure({ ref: 'TopicsPolicy' })

export type TopicsPolicy = typeof TopicsPolicySchema.infer

export const FolderIdSchema = type('number.integer | null')
  .describe(
    'The ID of the folder to which the channel belongs.\n\nIs `null` if channel does not belong to any folder.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
  )
  .configure({ ref: 'FolderId' })

export type FolderId = typeof FolderIdSchema.infer

export const GroupSettingValueSchema = type(
  type('number.integer').describe(
    'The ID of the [user group](/help/user-groups) with this permission.\n',
  ),
)
  .or(
    type({
      'direct_members?': type('number.integer[]').describe(
        'The list of IDs of individual users in the collection of users with this permission.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this list would include\ndeactivated users who had the permission before being deactivated.\n',
      ),
      'direct_subgroups?': type('number.integer[]').describe(
        'The list of IDs of the groups in the collection of users with this permission.\n',
      ),
      '+': 'reject',
    }).describe('An object with these fields:\n'),
  )
  .configure({ ref: 'GroupSettingValue' })

export type GroupSettingValue = typeof GroupSettingValueSchema.infer

export const ChannelCanAddSubscribersGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to add subscribers to this channel.\n\nUsers who can administer the channel or have similar realm-level\npermissions can add subscribers to a public channel regardless\nof the value of this setting.\n\nUsers in this group need not be subscribed to a private channel to\nadd subscribers to it.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 342). Previously, there was no\nchannel-level setting for this permission.\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'ChannelCanAddSubscribersGroup' })

export type ChannelCanAddSubscribersGroup = typeof ChannelCanAddSubscribersGroupSchema.infer

export const CanRemoveSubscribersGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to remove subscribers from this channel.\n\nOrganization administrators can unsubscribe others from a channel as though\nthey were in this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349), channel administrators\ncould not unsubscribe other users if they were not an organization\nadministrator or part of `can_remove_subscribers_group`. Realm administrators\nwere not allowed to unsubscribe other users from a private channel if they\nwere not subscribed to that channel.\n\nPrior to Zulip 10.0 (feature level 320), this value was always the integer\nID of a system group.\n\nBefore Zulip 8.0 (feature level 197), the `can_remove_subscribers_group`\nsetting was named `can_remove_subscribers_group_id`.\n\nNew in Zulip 6.0 (feature level 142).\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanRemoveSubscribersGroup' })

export type CanRemoveSubscribersGroup = typeof CanRemoveSubscribersGroupSchema.infer

export const CanAdministerChannelGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to administer this channel.\n\nOrganization administrators can administer every channel as though they were\nin this group without being explicitly listed here.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\n**Changes**: Prior to Zulip 10.0 (feature level 349) a user needed to\n[have content access](/help/channel-permissions) to a channel in\norder to modify it. The exception to this rule was that organization\nadministrators can edit channel names and descriptions without\nhaving full access to the channel.\n\nNew in Zulip 10.0 (feature level 325). Prior to this\nchange, the permission to administer channels was limited to realm\nadministrators.\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanAdministerChannelGroup' })

export type CanAdministerChannelGroup = typeof CanAdministerChannelGroupSchema.infer

export const CanDeleteAnyMessageGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to delete any message in the channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete any message in the channel.\n\nUsers present in the organization-level `can_delete_any_message_group`\nsetting can always delete any message in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in `can_delete_any_message_group` were able\ndelete any message in the organization.\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanDeleteAnyMessageGroup' })

export type CanDeleteAnyMessageGroup = typeof CanDeleteAnyMessageGroupSchema.infer

export const CanDeleteOwnMessageGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to delete the messages that they have sent in the channel.\n\n[update-group-setting]: /api/group-setting-values#updating-group-setting-values\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to delete their own message in the channel.\n\nUsers with permission to delete any message in the channel\nand users present in the organization-level `can_delete_own_message_group` setting\ncan always delete their own messages in the channel if they\n[have content access](/help/channel-permissions) to that channel.\n\n**Changes**: New in Zulip 11.0 (feature level 407). Prior to this\nchange, only the users in the organization-level `can_delete_any_message_group`\nand `can_delete_own_message_group` settings were able delete their own messages in\nthe organization.\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanDeleteOwnMessageGroup' })

export type CanDeleteOwnMessageGroup = typeof CanDeleteOwnMessageGroupSchema.infer

export const CanMoveMessagesOutOfChannelGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to move messages out of this channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages out of the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_channels_group` setting can always move messages\nout of the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_channels_group` were able\nmove messages between channels.\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanMoveMessagesOutOfChannelGroup' })

export type CanMoveMessagesOutOfChannelGroup = typeof CanMoveMessagesOutOfChannelGroupSchema.infer

export const CanMoveMessagesWithinChannelGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to move messages within this channel.\n\nNote that a user must [have content access](/help/channel-permissions) to a\nchannel in order to move messages within the channel.\n\nChannel administrators and users present in the organization-level\n`can_move_messages_between_topics_group` setting can always move messages\nwithin the channel if they [have content access](/help/channel-permissions) to\nthe channel.\n\n**Changes**: New in Zulip 11.0 (feature level 396). Prior to this\nchange, only the users in `can_move_messages_between_topics_group` were able\nmove messages between topics of a channel.\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanMoveMessagesWithinChannelGroup' })

export type CanMoveMessagesWithinChannelGroup = typeof CanMoveMessagesWithinChannelGroupSchema.infer

export const CanSendMessageGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to post in this channel.\n\nNote that a user must have metadata access to a channel and permission\nto administer the channel in order to modify this setting.\n\nNote that using this permission to send a message to a new topic requires\nalso having permission to create new topics in the channel.\n\n**Changes**: New in Zulip 10.0 (feature level 333). Previously\n`stream_post_policy` field used to control the permission to\npost in the channel.\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanSendMessageGroup' })

export type CanSendMessageGroup = typeof CanSendMessageGroupSchema.infer

export const CanSubscribeGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to subscribe themselves to this channel.\n\nEveryone, excluding guests, can subscribe to any public channel\nirrespective of this setting.\n\nUsers in this group can subscribe to a private channel as well.\n\nNote that a user must [have content access](/help/channel-permissions)\nto a channel and permission to administer the channel in order to\nmodify this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 357).\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanSubscribeGroup' })

export type CanSubscribeGroup = typeof CanSubscribeGroupSchema.infer

export const CanResolveTopicsGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to resolve topics in the channel.\n\nUsers who have similar realm-level permissions can resolve topics\nin a channel regardless of the value of this setting.\n\n**Changes**: New in Zulip 11.0 (feature level 402).\n\n[setting-values]: /api/group-setting-values\n',
    ),
  )
  .configure({ ref: 'CanResolveTopicsGroup' })

export type CanResolveTopicsGroup = typeof CanResolveTopicsGroupSchema.infer

export const CanCreateTopicGroupSchema = type(GroupSettingValueSchema)
  .and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users\nwho have permission to create a new topic in this channel.\n\nNote that using this permission requires also having permission to\nsend messages in the channel.\n\nNote that this must be the `role:everyone` [system group][system-groups]\nfor [private channels with protected history][private-channels].\n\n**Changes**: New in Zulip 12.0 (feature level 441). Previously,\nif you could send messages in a channel, you could create topics in\nthe channel.\n\n[setting-values]: /api/group-setting-values\n[private-channels]: /help/channel-permissions/#private-channels\n[system-groups]: /api/group-setting-values#system-groups\n',
    ),
  )
  .configure({ ref: 'CanCreateTopicGroup' })

export type CanCreateTopicGroup = typeof CanCreateTopicGroupSchema.infer

export const BasicChannelBaseSchema = type({
  'stream_id?': type('number.integer').describe('The unique ID of the channel.\n'),
  'name?': type('string').describe('The name of the channel.\n'),
  'is_archived?': type('boolean').describe(
    'A boolean indicating whether the channel is [archived](/help/archive-a-channel).\n\n**Changes**: New in Zulip 10.0 (feature level 315).\nPreviously, this endpoint never returned archived channels.\n',
  ),
  'description?': type('string').describe(
    "The short description of the channel in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format,\nintended to be used to prepopulate UI for editing a channel's\ndescription.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
  ),
  'date_created?': type('number.integer').describe(
    'The UNIX timestamp for when the channel was created, in UTC seconds.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
  ),
  'creator_id?': type('number.integer | null').describe(
    'The ID of the user who created this channel.\n\nA `null` value means the channel has no recorded creator, which is often\nbecause the channel is very old, was created during realm creation or\nbecause it was created via a data import tool or [management command][management-commands].\n\n**Changes**: New in Zulip 9.0 (feature level 254).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
  ),
  'invite_only?': type('boolean').describe(
    'Specifies whether the channel is private or not.\nOnly people who have been invited can access a private channel.\n',
  ),
  'rendered_description?': type('string').describe(
    'The short description of the channel rendered as HTML, intended to\nbe used when displaying the channel description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n',
  ),
  'is_web_public?': type('boolean').describe(
    'Whether the channel has been configured to allow unauthenticated\naccess to its message history from the web.\n\n**Changes**: New in Zulip 2.1.0.\n',
  ),
  'stream_post_policy?': type('number.integer').describe(
    'A deprecated representation of a superset of the users who\nhave permission to post messages to the channel available\nfor backwards-compatibility. Clients should use\n`can_send_message_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Any user can post.\n- 2 = Only administrators can post.\n- 3 = Only [full members][calc-full-member] can post.\n- 4 = Only moderators can post.\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 333) and\nreplaced by `can_send_message_group`, which supports finer\nresolution of configurations, resulting in this property being\ninaccurate following that transition.\n\nNew in Zulip 3.0 (feature level 1), replacing the previous\n`is_announcement_only` boolean.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
  ),
  'message_retention_days?': type('number.integer | null').describe(
    'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). There are two special values:\n\n- `null`, the default, means the channel will inherit the organization\n  level setting.\n- `-1` encodes retaining messages in this channel forever.\n\n**Changes**: New in Zulip 3.0 (feature level 17).\n',
  ),
  'default_push_notifications?': DefaultPushNotificationsSchema,
  'history_public_to_subscribers?': type('boolean').describe(
    'Whether the history of the channel is public to its subscribers.\n\nCurrently always true for public channels (i.e. `"invite_only": false` implies\n`"history_public_to_subscribers": true`), but clients should not make that\nassumption, as we may change that behavior in the future.\n',
  ),
  'topics_policy?': TopicsPolicySchema,
  'first_message_id?': type('number.integer | null').describe(
    'The ID of the first message in the channel.\n\nIntended to help clients determine whether they need to display\nUI like the "show all topics" widget that would suggest the channel\nhas older history that can be accessed.\n\nIs `null` for channels with no message history.\n\n**Changes**: New in Zulip 2.1.0.\n',
  ),
  'folder_id?': FolderIdSchema,
  'is_recently_active?': type('boolean').describe(
    'Whether the channel has recent message activity. Clients should use this to implement\n[hide inactive channels](/help/manage-inactive-channels) if\n`demote_inactive_streams` is enabled.\n\n**Changes**: New in Zulip 10.0 (feature level 323). Previously, clients implemented the\ndemote_inactive_streams from local message history, resulting in a choppy loading\nexperience.\n',
  ),
  'is_announcement_only?': type('boolean').describe(
    'Whether the given channel is announcement only or not.\n\n**Changes**: Deprecated in Zulip 3.0 (feature level 1). Clients\nshould use `stream_post_policy` instead.\n',
  ),
  'can_add_subscribers_group?': ChannelCanAddSubscribersGroupSchema,
  'can_remove_subscribers_group?': CanRemoveSubscribersGroupSchema,
  'can_administer_channel_group?': CanAdministerChannelGroupSchema,
  'can_delete_any_message_group?': CanDeleteAnyMessageGroupSchema,
  'can_delete_own_message_group?': CanDeleteOwnMessageGroupSchema,
  'can_move_messages_out_of_channel_group?': CanMoveMessagesOutOfChannelGroupSchema,
  'can_move_messages_within_channel_group?': CanMoveMessagesWithinChannelGroupSchema,
  'can_send_message_group?': CanSendMessageGroupSchema,
  'can_subscribe_group?': CanSubscribeGroupSchema,
  'can_resolve_topics_group?': CanResolveTopicsGroupSchema,
  'can_create_topic_group?': CanCreateTopicGroupSchema,
  'subscriber_count?': type('number').describe(
    "The total number of non-deactivated users (including bots) who\nare subscribed to the channel. Clients are responsible for updating\nthis value using `peer_add` and `peer_remove` events.\n\nThe server's internals cannot guarantee this value is correctly\nsynced with `peer_add` and `peer_remove` events for the channel. As\na result, if a (rare) race occurs between a change in the channel's\nsubscribers and fetching this value, it is possible for a client\nthat is correctly following the events protocol to end up with a\npermanently off-by-one error in the channel's subscriber count.\n\nClients are recommended to fetch full subscriber data for a channel\nin contexts where it is important to avoid this risk. The official\nweb application, for example, uses this field primarily while\nwaiting to fetch a given channel's full subscriber list from the\nserver.\n\n**Changes**: New in Zulip 11.0 (feature level 394).\n",
  ),
})
  .describe('Object containing basic details about the channel.\n')
  .configure({ ref: 'BasicChannelBase' })

export type BasicChannelBase = typeof BasicChannelBaseSchema.infer

export const BasicChannelSchema = type(BasicChannelBaseSchema)
  .and(
    type({
      stream_id: 'unknown',
      name: 'unknown',
      is_archived: 'unknown',
      description: 'unknown',
      date_created: 'unknown',
      creator_id: 'unknown | null',
      invite_only: 'unknown',
      rendered_description: 'unknown',
      is_web_public: 'unknown',
      stream_post_policy: 'unknown',
      message_retention_days: 'unknown | null',
      default_push_notifications: 'unknown',
      history_public_to_subscribers: 'unknown',
      'topics_policy?': 'unknown',
      first_message_id: 'unknown | null',
      folder_id: 'unknown | null',
      is_recently_active: 'unknown',
      is_announcement_only: 'unknown',
      'can_add_subscribers_group?': 'unknown',
      can_remove_subscribers_group: 'unknown',
      'can_administer_channel_group?': 'unknown',
      'can_delete_any_message_group?': 'unknown',
      'can_delete_own_message_group?': 'unknown',
      'can_move_messages_out_of_channel_group?': 'unknown',
      'can_move_messages_within_channel_group?': 'unknown',
      'can_send_message_group?': 'unknown',
      can_subscribe_group: 'unknown',
      'can_resolve_topics_group?': 'unknown',
      'can_create_topic_group?': 'unknown',
      subscriber_count: 'unknown',
      stream_weekly_traffic: type('number.integer | null').describe(
        'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, no information is provided on the average traffic.\nThis can be because the channel was recently created and there\nis insufficient data to make an estimate, or because the server\nwishes to omit this information for this client, this realm, or\nthis endpoint or type of event.\n\n**Changes**: New in Zulip 8.0 (feature level 199). Previously, this\nstatistic was available only in subscription objects.\n',
      ),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'BasicChannel' })

export type BasicChannel = typeof BasicChannelSchema.infer

export const BotConfigurationSchema = type({
  '[string]': type('string').describe(
    '`{config_key}`: Description/value of the configuration data key.\n',
  ),
})
  .describe(
    'A dictionary of string key/value pairs, which describe the configuration\nfor the bot. These are usually details like API keys, and are unique to\nthe integration/bot. Can be an empty dictionary.\n',
  )
  .configure({ ref: 'BotConfiguration' })

export type BotConfiguration = typeof BotConfigurationSchema.infer

export const BasicBotBaseSchema = type({
  'user_id?': type('number.integer').describe('The user ID of the bot.\n'),
  'default_sending_stream?': type('string | null').describe(
    "The default sending channel of the bot. If `null`, the bot doesn't\nhave a default sending channel.\n",
  ),
  'default_events_register_stream?': type('string | null').describe(
    "The default channel for which the bot receives events/register data.\nIf `null`, the bot doesn't have such a default channel.\n",
  ),
  'default_all_public_streams?': type('boolean').describe(
    'Whether the bot can send messages to all channels by default.\n',
  ),
  'services?': type(
    type(
      type({
        'base_url?': type('string').describe(
          'The URL the outgoing webhook is configured to post to.\n',
        ),
        'token?': type('string').describe(
          'A unique token that the third-party service can use to confirm\nthat the request is indeed coming from Zulip.\n',
        ),
        'interface?': type('number.integer').describe(
          "An integer indicating what format requests are posted in:\n\n- 1 = Zulip's native outgoing webhook format.\n- 2 = Emulate the Slack outgoing webhook format.\n",
        ),
        '+': 'reject',
      }).describe('When the bot is an outgoing webhook.\n'),
    )
      .or(
        type({
          'service_name?': type('string').describe('The name of the bot.\n'),
          'config_data?': BotConfigurationSchema,
          '+': 'reject',
        }).describe('When the bot is an embedded bot.\n'),
      )
      .describe(
        'Object with extra configuration details for the bot. The fields in the\nobject depend on the type of bot.\n',
      ),
  )
    .array()
    .describe(
      'An array containing extra configuration fields only relevant for\noutgoing webhook bots and embedded bots. This is always a single-element\narray.\n\nWe consider this part of the Zulip API to be unstable; it is used only\nfor UI elements for administering bots and is likely to change.\n',
    ),
}).configure({ ref: 'BasicBotBase' })

export type BasicBotBase = typeof BasicBotBaseSchema.infer

export const BasicBotSchema = type(BasicBotBaseSchema)
  .and(
    type({
      'user_id?': 'unknown',
      'default_sending_stream?': 'unknown | null',
      'default_events_register_stream?': 'unknown | null',
      'default_all_public_streams?': 'unknown',
      'services?': 'unknown',
      '+': 'reject',
    }),
  )
  .configure({ ref: 'BasicBot' })

export type BasicBot = typeof BasicBotSchema.infer

export const BotSchema = type(BasicBotBaseSchema)
  .and(
    type({
      'user_id?': 'unknown',
      'default_sending_stream?': 'unknown | null',
      'default_events_register_stream?': 'unknown | null',
      'default_all_public_streams?': 'unknown',
      'services?': 'unknown',
      '+': 'reject',
    }).describe(
      'Object containing details of a bot.\n\n**Changes**: Removed `avatar_url`, `bot_type`, `email`,\n`full_name`, `is_active` and `owner_id` fields from the\ndictionary in Zulip 12.0 (feature level 474). Clients\ncan get all these data from the corresponding user object.\n\nRemoved `api_key` field from the dictionary in\nZulip 12.0 (feature level 474). Clients now use\n[`GET /bots/{bot_id}/api_key`](/api/get-bot-api-key) to get\napi key for the bot.\n',
    ),
  )
  .configure({ ref: 'Bot' })

export type Bot = typeof BotSchema.infer

export const WebhookConfigOptionSchema = type(
  type({
    'key?': type('string').describe('A key for the configuration option.\n'),
    'label?': type('string').describe('A human-readable label of the configuration option.\n'),
    'validator?': type('string').describe(
      'The name of the validator function for the configuration\noption.\n',
    ),
    '+': 'reject',
  }),
)
  .array()
  .describe(
    'An array of configuration options that can be set when creating\na bot user for this incoming webhook integration.\n\nThis is an unstable API. Please discuss in chat.zulip.org before\nusing it.\n\n**Changes**: As of Zulip 11.0 (feature level 403), this\nobject is reserved for integration-specific configuration options\nthat can be set when creating a bot user. Previously, this object\nalso included optional webhook URL parameters, which are now\nspecified in the `url_options` object.\n\nBefore Zulip 10.0 (feature level 318), this field was named `config`,\nand was reserved for configuration data key-value pairs.\n',
  )
  .configure({ ref: 'WebhookConfigOption' })

export type WebhookConfigOption = typeof WebhookConfigOptionSchema.infer

export const WebhookUrlOptionSchema = type(
  type({
    'key?': type('string').describe('The name of the URL parameter.\n'),
    'label?': type('string').describe('The label used for the input field in the UI.\n'),
    'input_type?': type('string').describe(
      'The type of input field this URL parameter maps to in the UI.\n',
    ),
    '+': 'reject',
  }),
)
  .array()
  .describe(
    'An array of optional URL parameter options for the incoming webhook\nintegration. In the web app, these are used when\n[generating a URL for an integration](/help/generate-integration-url).\n\n**Changes**: Before Zulip 12.0 (feature level 485), `input_type`\nwas named `validator`.\n\nNew in Zulip 11.0 (feature level 403). Previously, these optional\nURL parameter options were included in the `config_options` object.\n',
  )
  .configure({ ref: 'WebhookUrlOption' })

export type WebhookUrlOption = typeof WebhookUrlOptionSchema.infer

export const CustomProfileFieldSchema = type({
  id: type('number.integer').describe(
    'The ID of the custom profile field. This will be referenced in the custom\nprofile fields section of user objects.\n',
  ),
  type: type('number.integer').describe(
    'An integer indicating the type of the custom profile field, which determines\nhow it is configured and displayed to users.\n\nSee the [Custom profile fields](/help/custom-profile-fields#profile-field-types)\narticle for details on what each type means.\n\n- **1**: Short text\n- **2**: Paragraph\n- **3**: Dropdown\n- **4**: Date\n- **5**: Link\n- **6**: Users\n- **7**: External account\n- **8**: Pronouns\n\n**Changes**: Field type `8` added in Zulip 6.0 (feature level 151).\n',
  ),
  order: type('number.integer').describe(
    "Custom profile fields are displayed in both settings UI and\nUI showing users' profiles in increasing `order`.\n",
  ),
  name: type('string').describe('The name of the custom profile field.\n'),
  hint: type('string').describe(
    'The help text to be displayed for the custom profile field in user-facing\nsettings UI for configuring custom profile fields.\n',
  ),
  'field_data?': type('string').describe(
    'Field types 3 (Dropdown) and 7 (External account) support storing\nadditional configuration for the field type in the `field_data` attribute.\n\nFor field type 3 (Dropdown), this attribute is a JSON object\ndefining the choices and the order they will be displayed in the\ndropdown UI for individual users to select an option.\n\nThe interface for field type 7 is not yet stabilized.\n',
  ),
  'display_in_profile_summary?': type('boolean').describe(
    'Whether the custom profile field, display or not on the user card.\n\nMust be false for `Users`\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: Before Zulip 12.0 (feature level 476), the\n"Paragraph" field type was not supported.\n\nNew in Zulip 6.0 (feature level 146).\n',
  ),
  required: type('boolean').describe(
    'Whether an organization administrator has configured this profile field as\nrequired.\n\nBecause the required property is mutable, clients cannot assume that a required\ncustom profile field has a value. The Zulip web application displays a prominent\nbanner to any user who has not set a value for a required field.\n\n**Changes**: New in Zulip 9.0 (feature level 244).\n',
  ),
  editable_by_user: type('boolean').describe(
    'Whether regular users can edit this profile field on their own account.\n\nNote that organization administrators can edit custom profile fields for any user\nregardless of this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 296).\n',
  ),
  'use_for_user_matching?': type('boolean').describe(
    'Whether this custom profile field should be used to match users in typeahead\nsuggestions. Only allowed for Short Text and External Account\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 455).\n',
  ),
  '+': 'reject',
})
  .describe(
    'Dictionary containing the details of a custom profile field configured\nfor this organization.\n',
  )
  .configure({ ref: 'CustomProfileField' })

export type CustomProfileField = typeof CustomProfileFieldSchema.infer

export const CustomProfileFieldHintSchemaSchema = type('string')
  .describe(
    'The help text to be displayed for the custom profile field in user-facing\nsettings UI for configuring custom profile fields.\n',
  )
  .configure({ ref: 'CustomProfileFieldHintSchema' })

export type CustomProfileFieldHintSchema = typeof CustomProfileFieldHintSchemaSchema.infer

export const CustomProfileFieldDataSchemaSchema = type({})
  .describe(
    'Field types 3 (Dropdown) and 7 (External account) support storing\nadditional configuration for the field type in the `field_data` attribute.\n\nFor field type 3 (Dropdown), this attribute is a JSON object\ndefining the choices and the order they will be displayed in the\ndropdown UI for individual users to select an option.\n\nThe interface for field type 7 is not yet stabilized.\n\nSee [profile field types](/help/custom-profile-fields#profile-field-types)\nor the [`field_type` parameter](/api/create-custom-profile-field#parameter-field_type)\nfor what each field type number means.\n',
  )
  .configure({ ref: 'CustomProfileFieldDataSchema' })

export type CustomProfileFieldDataSchema = typeof CustomProfileFieldDataSchemaSchema.infer

export const CustomProfileFieldDisplayInProfileSummarySchemaSchema = type('boolean')
  .describe(
    'Whether clients should display this profile field in the summary section of a\nuser\'s profile (or in a more easily accessible "small profile").\n\nAt most 2 profile fields may have this property be true in a given\norganization.\n\nThe "Users" profile field is not supported, but that is likely to\nbe temporary.\n\n**Changes**: Before Zulip 12.0 (feature level 476), the\n"Paragraph" field type was not supported.\n\nNew in Zulip 6.0 (feature level 146).\n',
  )
  .configure({ ref: 'CustomProfileFieldDisplayInProfileSummarySchema' })

export type CustomProfileFieldDisplayInProfileSummarySchema =
  typeof CustomProfileFieldDisplayInProfileSummarySchemaSchema.infer

export const CustomProfileFieldRequiredSchemaSchema = type('boolean')
  .describe(
    'Whether an organization administrator has configured this profile field as\nrequired.\n\nBecause the required property is mutable, clients cannot assume that a required\ncustom profile field has a value. The Zulip web application displays a prominent\nbanner to any user who has not set a value for a required field.\n\n**Changes**: New in Zulip 9.0 (feature level 244).\n',
  )
  .configure({ ref: 'CustomProfileFieldRequiredSchema' })

export type CustomProfileFieldRequiredSchema = typeof CustomProfileFieldRequiredSchemaSchema.infer

export const CustomProfileFieldEditableByUserSchemaSchema = type('boolean')
  .describe(
    'Whether regular users can edit this profile field on their own account.\n\nNote that organization administrators can edit custom profile fields for any user\nregardless of this setting.\n\n**Changes**: New in Zulip 10.0 (feature level 296).\n',
  )
  .configure({ ref: 'CustomProfileFieldEditableByUserSchema' })

export type CustomProfileFieldEditableByUserSchema =
  typeof CustomProfileFieldEditableByUserSchemaSchema.infer

export const CustomProfileFieldUseForUserMatchingSchemaSchema = type('boolean')
  .describe(
    'Whether this custom profile field should be used to match users in typeahead\nsuggestions. Only allowed for Short Text and External Account\n[profile field types](/help/custom-profile-fields#profile-field-types).\n\nThis field is only included when its value is `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 455).\n',
  )
  .configure({ ref: 'CustomProfileFieldUseForUserMatchingSchema' })

export type CustomProfileFieldUseForUserMatchingSchema =
  typeof CustomProfileFieldUseForUserMatchingSchemaSchema.infer

export const OnboardingStepSchema = type({
  'type?': type('string').describe(
    'The type of the onboarding step. Valid value is `"one_time_notice"`.\n\n**Changes**: Removed type `"hotspot"` in Zulip 9.0 (feature level 259).\n\nNew in Zulip 8.0 (feature level 233).\n',
  ),
  'name?': type('string').describe('The name of the onboarding step.\n'),
  '+': 'reject',
})
  .describe('Dictionary containing details of a single onboarding step.\n')
  .configure({ ref: 'OnboardingStep' })

export type OnboardingStep = typeof OnboardingStepSchema.infer

export const RealmAuthenticationMethodSchema = type({
  'enabled?': type('boolean').describe(
    'Boolean describing whether the authentication method (i.e. its key)\nis enabled in this organization.\n',
  ),
  'available?': type('boolean').describe(
    'Boolean describing whether the authentication method is available for use.\nIf false, the organization is not eligible to enable the authentication\nmethod.\n',
  ),
  'unavailable_reason?': type('string').describe(
    "Reason why the authentication method is unavailable. This field is optional\nand is only present when 'available' is false.\n",
  ),
  '+': 'reject',
})
  .describe(
    'Dictionary describing the properties of an authentication method for the\norganization - its enabled status and availability for use by the\norganization.\n',
  )
  .configure({ ref: 'RealmAuthenticationMethod' })

export type RealmAuthenticationMethod = typeof RealmAuthenticationMethodSchema.infer

export const RealmEmojiSchema = type({
  'id?': type('string').describe("The ID for this emoji, same as the object's key.\n"),
  'name?': type('string').describe(
    'The user-friendly name for this emoji. Users in the organization\ncan use this emoji by writing this name between colons (`:name :`).\n',
  ),
  'source_url?': type('string').describe(
    "The path relative to the organization's URL where the\nemoji's image can be found.\n",
  ),
  'still_url?': type('string | null').describe(
    "Only non-null when the emoji's image is animated.\n\nThe path relative to the organization's URL where a still\n(not animated) version of the emoji can be found. (This is\ncurrently always the first frame of the animation).\n\nThis is useful for clients to display the emoji in contexts\nwhere continuously animating it would be a bad user experience\n(E.g. because it would be distracting).\n\n**Changes**: New in Zulip 5.0 (added as optional field in\nfeature level 97 and then made mandatory, but nullable, in\nfeature level 113).\n",
  ),
  'deactivated?': type('boolean').describe('Whether the emoji has been deactivated or not.\n'),
  'author_id?': type('number.integer | null').describe(
    'The user ID of the user who uploaded the custom emoji.\nWill be `null` if the uploader is unknown.\n\n**Changes**: New in Zulip 3.0 (feature level 7). Previously\nwas accessible via an `author` object with an `id` field.\n',
  ),
  '+': 'reject',
})
  .describe('Object containing details about an emoji. It has the\nfollowing properties:\n')
  .configure({ ref: 'RealmEmoji' })

export type RealmEmoji = typeof RealmEmojiSchema.infer

export const RealmDomainSchema = type({
  domain: type('string').describe('The allowed domain.\n'),
  allow_subdomains: type('boolean').describe('Whether subdomains are allowed for this domain.\n'),
  '+': 'reject',
}).configure({ ref: 'RealmDomain' })

export type RealmDomain = typeof RealmDomainSchema.infer

export const RealmPlaygroundSchema = type({
  'id?': type('number.integer').describe('The unique ID for the realm playground.\n'),
  'name?': type('string').describe(
    'The user-visible display name of the playground. Clients\nshould display this in UI for picking which playground to\nopen a code block in, to differentiate between multiple\nconfigured playground options for a given pygments\nlanguage.\n\n**Changes**: New in Zulip 4.0 (feature level 49).\n',
  ),
  'pygments_language?': type('string').describe(
    'The name of the Pygments language lexer for that\nprogramming language.\n',
  ),
  'url_template?': type('string').describe(
    'The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html)\ncompliant URL template for the playground. The template contains\nexactly one variable named `code`, which determines how the\nextracted code should be substituted in the playground URL.\n\n**Changes**: New in Zulip 8.0 (feature level 196). This replaced the\n`url_prefix` parameter, which was used to construct URLs by just\nconcatenating url_prefix and code.\n',
  ),
  '+': 'reject',
})
  .describe('Object containing details about a realm playground.\n')
  .configure({ ref: 'RealmPlayground' })

export type RealmPlayground = typeof RealmPlaygroundSchema.infer

export const RealmExportSchema = type({
  'id?': type('number.integer').describe('The ID of the data export.\n'),
  'acting_user_id?': type('number.integer').describe(
    'The ID of the user who created the data export.\n',
  ),
  'export_time?': type('number').describe(
    'The UNIX timestamp of when the data export was started.\n',
  ),
  'deleted_timestamp?': type('number | null').describe(
    'The UNIX timestamp of when the data export was deleted.\n\nWill be `null` if the data export has not been deleted.\n',
  ),
  'failed_timestamp?': type('number | null').describe(
    "The UNIX timestamp of when the data export failed.\n\nWill be `null` if the data export succeeded, or if it's\nstill being generated.\n",
  ),
  'export_url?': type('string | null').describe(
    "The URL to download the generated data export.\n\nWill be `null` if the data export failed, if it's\nstill being generated, or if this export happened\non a previous server.\n\n**Changes**: Starting in Zulip 12.1 (feature levels 499-501, and\n506+), this is also `null` for exports that happened on a previous\nserver.\n",
  ),
  'pending?': type('boolean').describe(
    'Whether the data export is pending, which indicates it\nis still being generated, or if it succeeded, failed or\nwas deleted before being generated.\n\nDepending on the size of the organization, it can take\nanywhere from seconds to an hour to generate the data\nexport.\n',
  ),
  'export_from_prior_server?': type('boolean').describe(
    'Whether this data export happened on a previous server,\nand thus its tarball is no longer stored on this server.\nThis is `true` for records that were carried across a\nrealm import; the record is preserved for audit purposes\nbut its data is no longer available for download.\n\n**Changes**: New in Zulip 12.1 (feature levels 499-501, and 506+).\n',
  ),
  'export_type?': type("'public' | 'full_with_consent' | 'full_without_consent'").describe(
    'Whether the data export is public, full with consent, or full without consent.\n\n- `public` = Public data export.\n- `full_with_consent` = Public and private data export (with consent), which includes private data\n  for users who have granted consent.\n- `full_without_consent` = All public and private data, which includes private data for all users.\n\n**Changes**: Zulip 12.0 (feature level 449) changed the type of\nthis field from int to string with `1` being replaced by `public` and\n`2` being replaced by `full_with_consent`. The option `full_without_consent`\nwas added for full exports without member consent.\n\nNew in Zulip 10.0 (feature level 304). Previously,\nthe export type was not included in these objects because only\npublic data exports could be created or listed via the API or UI.\n',
  ),
  '+': 'reject',
})
  .describe('Object containing details about a\n[data export](/help/export-your-organization).\n')
  .configure({ ref: 'RealmExport' })

export type RealmExport = typeof RealmExportSchema.infer

export const UserGroupSchema = type({
  'name?': type('string').describe('The name of the user group.\n'),
  'date_created?': type('number.integer | null').describe(
    'The UNIX timestamp for when the user group was created, in UTC seconds.\n\nA `null` value means the user group has no recorded date, which is often\nbecause the user group is very old, or because it was created via a data\nimport tool or [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
  ),
  'creator_id?': type('number.integer | null').describe(
    'The ID of the user who created this user group.\n\nA `null` value means the user group has no recorded creator, which is often\nbecause the user group is very old, or because it was created via a data\nimport tool or [management command][management-commands].\n\n**Changes**: New in Zulip 10.0 (feature level 292).\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
  ),
  'description?': type('string').describe('The description of the user group.\n'),
  'members?': type('number.integer[]').describe(
    'Array containing the ID of the users who are\nmembers of this user group.\n\n**Changes**: Prior to Zulip 10.0 (feature level 303), this\nlist also included deactivated users who were members of\nthe user group before being deactivated.\n',
  ),
  'direct_subgroup_ids?': type('number.integer[]').describe(
    'Array containing the ID of the direct_subgroups of\nthis user group.\n\n**Changes**: New in Zulip 6.0 (feature level 131).\nIntroduced in feature level 127 as `subgroups`, but\nclients can ignore older events as this feature level\npredates subgroups being fully implemented.\n',
  ),
  'id?': type('number.integer').describe('The ID of the user group.\n'),
  'is_system_group?': type('boolean').describe(
    'Whether the user group is a system group which cannot be\ndirectly modified by users.\n\n**Changes**: New in Zulip 5.0 (feature level 93).\n',
  ),
  'can_add_members_group?': type(GroupSettingValueSchema).and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users who\nhave permission to add members to this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 305). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
    ),
  ),
  'can_join_group?': type(GroupSettingValueSchema).and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users who\nhave permission to join this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 301).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
    ),
  ),
  'can_leave_group?': type(GroupSettingValueSchema).and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users who\nhave permission to leave this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 308).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
    ),
  ),
  'can_manage_group?': type(GroupSettingValueSchema).and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users who\nhave permission to [manage this user group][manage-user-groups].\n\n**Changes**: New in Zulip 10.0 (feature level 283).\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[manage-user-groups]: /help/manage-user-groups\n',
    ),
  ),
  'can_mention_group?': type(GroupSettingValueSchema).and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users who\nhave permission to [mention this user group][mentions].\n\n**Changes**: Before Zulip 9.0 (feature level 258), this setting was\nalways the integer form of a [group-setting value][setting-values].\n\nBefore Zulip 8.0 (feature level 198), this setting was named\n`can_mention_group_id`.\n\nNew in Zulip 8.0 (feature level 191). Previously, groups could be\nmentioned only if they were not [system groups][system-groups].\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n[system-groups]: /api/group-setting-values#system-groups\n[mentions]: /help/mention-a-user-or-group\n',
    ),
  ),
  'can_remove_members_group?': type(GroupSettingValueSchema).and(
    type('unknown').describe(
      'A [group-setting value][setting-values] defining the set of users who\nhave permission to remove members from this user group.\n\n**Changes**: New in Zulip 10.0 (feature level 324). Previously, this\npermission was controlled by the `can_manage_group` setting.\n\nWill be one of the following:\n\n[setting-values]: /api/group-setting-values\n',
    ),
  ),
  'deactivated?': type('boolean').describe(
    'Whether the user group is deactivated. Deactivated groups\ncannot be used as a subgroup of another group or used for\nany other purpose.\n\n**Changes**: New in Zulip 10.0 (feature level 290).\n',
  ),
  '+': 'reject',
})
  .describe("Object containing the user group's attributes.\n")
  .configure({ ref: 'UserGroup' })

export type UserGroup = typeof UserGroupSchema.infer

export const GroupSettingValueUpdateSchema = type({
  new: type(
    type('unknown').describe(
      'The new [group-setting value](/api/group-setting-values) for who would\nhave this permission.\n',
    ),
  ).and(GroupSettingValueSchema),
  'old?': type(
    type('unknown').describe(
      'The expected current [group-setting value](/api/group-setting-values)\nfor who has this permission.\n',
    ),
  ).and(GroupSettingValueSchema),
  '+': 'reject',
}).configure({ ref: 'GroupSettingValueUpdate' })

export type GroupSettingValueUpdate = typeof GroupSettingValueUpdateSchema.infer

export const InviteSchema = type({
  'id?': type('number.integer').describe(
    'The ID of the invitation.\n\nNote that email invitations and reusable invitation links are stored\nin different database tables on the server, so each ID is guaranteed\nto be unique in combination with the boolean value of `is_multiuse`,\ne.g. there can only be one invitation with `id: 1` and `is_multiuse:\ntrue`.\n',
  ),
  'invited_by_user_id?': type('number.integer').describe(
    'The [user ID](/api/get-user) of the user who created the invitation.\n\n**Changes**: New in Zulip 3.0 (feature level 22), replacing the `ref`\nfield which contained the Zulip display email address of the user who\ncreated the invitation.\n',
  ),
  'invited?': type('number.integer').describe(
    'The UNIX timestamp for when the invitation was created, in UTC seconds.\n',
  ),
  'expiry_date?': type('number.integer | null').describe(
    'The UNIX timestamp for when the invitation will expire, in UTC seconds.\nIf `null`, the invitation never expires.\n',
  ),
  'invited_as?': type('100 | 200 | 300 | 400 | 600').describe(
    'The [organization-level role](/api/roles-and-permissions) of the user that\nis created when the invitation is accepted.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n',
  ),
  'email?': type('string').describe(
    'The email address the invitation was sent to. This will not be present when\n`is_multiuse` is `true` (i.e. the invitation is a reusable invitation link).\n',
  ),
  'notify_referrer_on_join?': type('boolean').describe(
    'A boolean indicating whether the referrer has opted to receive a direct\nmessage from [notification bot](/help/configure-automated-notices) when a user\naccount is created using this invitation.\n\n**Changes**: New in Zulip 9.0 (feature level 267). Previously,\nreferrers always received such direct messages.\n',
  ),
  'link_url?': type('string').describe(
    'The URL of the reusable invitation link. This will not be present when\n`is_multiuse` is `false` (i.e. the invitation is an email invitation).\n',
  ),
  'is_multiuse?': type('boolean').describe(
    'A boolean specifying whether the [invitation](/help/invite-new-users) is a\nreusable invitation link or an email invitation.\n',
  ),
  '+': 'reject',
})
  .describe('A dictionary containing details about an [invitation](/help/invite-new-users).\n')
  .configure({ ref: 'Invite' })

export type Invite = typeof InviteSchema.infer

export const InviteExpirationParameterSchema = type('number.integer | null')
  .describe(
    'The number of minutes before the invitation will expire. If `null`, the\ninvitation will never expire. If unspecified, the server will use a default\nvalue (based on the `INVITATION_LINK_VALIDITY_MINUTES` server setting, which\ndefaults to 14400, i.e. 10 days) for when the invitation will expire.\n\n**Changes**: New in Zulip 6.0 (feature level 126). Previously, there was an\n`invite_expires_in_days` parameter, which specified the duration in days instead\nof minutes.\n',
  )
  .configure({ ref: 'InviteExpirationParameter' })

export type InviteExpirationParameter = typeof InviteExpirationParameterSchema.infer

export const InviteRoleParameterSchema = type('100 | 200 | 300 | 400 | 600')
  .describe(
    'The [organization-level role](/api/roles-and-permissions) of the user that is\ncreated when the invitation is accepted.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\nUsers can only create invitation links for\n[roles with equal or stricter restrictions](/api/roles-and-permissions#permission-levels)\nas their own. For example, a moderator cannot invite someone to be an owner\nor administrator, but they can invite them to be a moderator or member.\n\n**Changes**: In Zulip 4.0 (feature level 61), added support for inviting\nusers as moderators.\n',
  )
  .configure({ ref: 'InviteRoleParameter' })

export type InviteRoleParameter = typeof InviteRoleParameterSchema.infer

export const SubscriptionSchema = type({
  'stream_id?': type('number.integer').describe('The unique ID of a channel.\n'),
  'name?': type('string').describe('The name of a channel.\n'),
  'description?': type('string').describe(
    "The [description](/help/change-the-channel-description) of the channel in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format,\nintended to be used to prepopulate UI for editing a channel's\ndescription.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n\nSee also `rendered_description`.\n",
  ),
  'rendered_description?': type('string').describe(
    'The [description](/help/change-the-channel-description) of the channel rendered as HTML, intended to\nbe used when displaying the channel description in a UI.\n\nOne should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax\nwork correctly. And any client-side security logic for\nuser-generated message content should be applied when displaying\nthis HTML as though it were the body of a Zulip message.\n\nSee also `description`.\n',
  ),
  'date_created?': type('number.integer').describe(
    'The UNIX timestamp for when the channel was created, in UTC seconds.\n\n**Changes**: New in Zulip 4.0 (feature level 30).\n',
  ),
  'creator_id?': type('number.integer | null').describe(
    'The ID of the user who created this channel.\n\nA `null` value means the channel has no recorded creator, which is often\nbecause the channel is very old, was created during realm creation or\nbecause it was created via a data import tool or [management command][management-commands].\n\n**Changes**: New in Zulip 9.0 (feature level 254).\n\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
  ),
  'invite_only?': type('boolean').describe(
    'Specifies whether the channel is private or not.\nOnly people who have been invited can access a private channel.\n',
  ),
  'subscribers?': type('number.integer[]').describe(
    'A list of user IDs of users who are also subscribed\nto a given channel. Included only if `include_subscribers` is `true`.\n',
  ),
  'partial_subscribers?': type('number.integer[]').describe(
    'If [`include_subscribers="partial"`](/api/get-subscriptions#parameter-include_subscribers)\nwas requested, the server may, at its discretion, send a\n`partial_subscribers` list rather than a `subscribers` list\nfor channels with a large number of subscribers.\n\nThe `partial_subscribers` list contains an arbitrary\nsubset of the channel\'s subscribers that is guaranteed\nto include all bot user subscribers as well as all\nusers who have been active in the last 14 days, but\notherwise can be chosen arbitrarily by the server.\n\n**Changes**: New in Zulip 11.0 (feature level 412).\n',
  ),
  'desktop_notifications?': type('boolean | null').describe(
    'A boolean specifying whether desktop notifications\nare enabled for the given channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, `enable_stream_desktop_notifications`, for\nthis channel.\n',
  ),
  'email_notifications?': type('boolean | null').describe(
    'A boolean specifying whether email notifications\nare enabled for the given channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, `enable_stream_email_notifications`, for\nthis channel.\n',
  ),
  'wildcard_mentions_notify?': type('boolean | null').describe(
    'A boolean specifying whether wildcard mentions\ntrigger notifications as though they were personal\nmentions in this channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, wildcard_mentions_notify, for\nthis channel.\n',
  ),
  'push_notifications?': type('boolean | null').describe(
    'A boolean specifying whether push notifications\nare enabled for the given channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, `enable_stream_push_notifications`, for\nthis channel.\n',
  ),
  'audible_notifications?': type('boolean | null').describe(
    'A boolean specifying whether audible notifications\nare enabled for the given channel.\n\nA `null` value means the value of this setting\nshould be inherited from the user-level default\nsetting, `enable_stream_audible_notifications`, for\nthis channel.\n',
  ),
  'pin_to_top?': type('boolean').describe(
    'A boolean specifying whether the given channel has been pinned\nto the top.\n',
  ),
  'is_muted?': type('boolean').describe(
    'Whether the user has muted the channel. Muted channels do\nnot count towards your total unread count and do not show\nup in the `Combined feed` view (previously known as `All messages`).\n\n**Changes**: Prior to Zulip 2.1.0, this feature was\nrepresented by the more confusingly named `in_home_view` (with the\nopposite value, `in_home_view=!is_muted`).\n',
  ),
  'web_left_sidebar_topics_order?': type('0 | 1 | 2').describe(
    "Whether the web/desktop application's left sidebar lists the\nchannel's resolved topics after its unresolved ones.\n\n- 0 - The value of this setting should be inherited from the\n  user-level default setting, `web_left_sidebar_topics_order`,\n  for this channel.\n- 1 - All topics in order of recent activity\n- 2 - Resolved topics after unresolved topics\n\n**Changes**: New in Zulip 14.0 (feature level 525).\n",
  ),
  'in_home_view?': type('boolean').describe(
    'Legacy property for if the given channel is muted, with inverted meaning.\n\n**Changes**: Deprecated in Zulip 2.1.0. Clients should use `is_muted`\nwhere available.\n',
  ),
  'is_announcement_only?': type('boolean').describe(
    'Whether only organization administrators can post to the channel.\n\n**Changes**: Deprecated in Zulip 3.0 (feature level 1). Clients\nshould use `stream_post_policy` instead.\n',
  ),
  'is_web_public?': type('boolean').describe(
    'Whether the channel has been configured to allow unauthenticated\naccess to its message history from the web.\n',
  ),
  'color?': type('string').describe("The user's personal color for the channel.\n"),
  'stream_post_policy?': type('number.integer').describe(
    'A deprecated representation of a superset of the users who\nhave permission to post messages to the channel available\nfor backwards-compatibility. Clients should use\n`can_send_message_group` instead.\n\nIt is an enum with the following possible values, corresponding\nto roles/system groups:\n\n- 1 = Any user can post.\n- 2 = Only administrators can post.\n- 3 = Only [full members][calc-full-member] can post.\n- 4 = Only moderators can post.\n\n**Changes**: Deprecated in Zulip 10.0 (feature level 333) and\nreplaced by `can_send_message_group`, which supports finer\nresolution of configurations, resulting in this property being\ninaccurate following that transition.\n\nNew in Zulip 3.0 (feature level 1), replacing the previous\n`is_announcement_only` boolean.\n\n[calc-full-member]: /api/roles-and-permissions#determining-if-a-user-is-a-full-member\n',
  ),
  'message_retention_days?': type('number.integer | null').describe(
    'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). There are two special values:\n\n- `null`, the default, means the channel will inherit the organization\n  level setting.\n- `-1` encodes retaining messages in this channel forever.\n\n**Changes**: New in Zulip 3.0 (feature level 17).\n',
  ),
  'default_push_notifications?': DefaultPushNotificationsSchema,
  'history_public_to_subscribers?': type('boolean').describe(
    'Whether the history of the channel is public to its subscribers.\n\nCurrently always true for public channels (i.e. `"invite_only": false` implies\n`"history_public_to_subscribers": true`), but clients should not make that\nassumption, as we may change that behavior in the future.\n',
  ),
  'first_message_id?': type('number.integer | null').describe(
    'The ID of the first message in the channel.\n\nIntended to help clients determine whether they need to display\nUI like the "show all topics" widget that would suggest the channel\nhas older history that can be accessed.\n\nIs `null` for channels with no message history.\n',
  ),
  'folder_id?': FolderIdSchema,
  'topics_policy?': TopicsPolicySchema,
  'is_recently_active?': type('boolean').describe(
    'Whether the channel has recent message activity. Clients should use this to implement\n[hiding inactive channels](/help/manage-inactive-channels).\n\n**Changes**: New in Zulip 10.0 (feature level 323). Previously, clients implemented the\ndemote_inactive_streams from local message history, resulting in a choppy loading\nexperience.\n',
  ),
  'stream_weekly_traffic?': type('number.integer | null').describe(
    'The average number of messages sent to the channel per week, as\nestimated based on recent weeks, rounded to the nearest integer.\n\nIf `null`, the channel was recently created and there is\ninsufficient data to estimate the average traffic.\n',
  ),
  'can_add_subscribers_group?': ChannelCanAddSubscribersGroupSchema,
  'can_remove_subscribers_group?': CanRemoveSubscribersGroupSchema,
  'can_administer_channel_group?': CanAdministerChannelGroupSchema,
  'can_delete_any_message_group?': CanDeleteAnyMessageGroupSchema,
  'can_delete_own_message_group?': CanDeleteOwnMessageGroupSchema,
  'can_move_messages_out_of_channel_group?': CanMoveMessagesOutOfChannelGroupSchema,
  'can_move_messages_within_channel_group?': CanMoveMessagesWithinChannelGroupSchema,
  'can_send_message_group?': CanSendMessageGroupSchema,
  'can_subscribe_group?': CanSubscribeGroupSchema,
  'can_resolve_topics_group?': CanResolveTopicsGroupSchema,
  'can_create_topic_group?': CanCreateTopicGroupSchema,
  'is_archived?': type('boolean').describe(
    'A boolean indicating whether the channel is [archived](/help/archive-a-channel).\n\n**Changes**: New in Zulip 10.0 (feature level 315).\nPreviously, subscriptions only included active\nchannels. Note that some endpoints will never return archived\nchannels unless the client declares explicit support for\nthem via the `archived_channels` client capability.\n',
  ),
  'subscriber_count?': type('number').describe(
    "The total number of non-deactivated users (including bots) who\nare subscribed to the channel. Clients are responsible for updating\nthis value using `peer_add` and `peer_remove` events.\n\nThe server's internals cannot guarantee this value is correctly\nsynced with `peer_add` and `peer_remove` events for the channel. As\na result, if a (rare) race occurs between a change in the channel's\nsubscribers and fetching this value, it is possible for a client\nthat is correctly following the events protocol to end up with a\npermanently off-by-one error in the channel's subscriber count.\n\nClients are recommended to fetch full subscriber data for a channel\nin contexts where it is important to avoid this risk. The official\nweb application, for example, uses this field primarily while\nwaiting to fetch a given channel's full subscriber list from the\nserver.\n\n**Changes**: New in Zulip 11.0 (feature level 394).\n",
  ),
  '+': 'reject',
}).configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const DefaultChannelGroupSchema = type({
  'name?': type('string').describe('Name of the default channel group.\n'),
  'description?': type('string').describe('Description of the default channel group.\n'),
  'id?': type('number.integer').describe('The ID of the default channel group.\n'),
  'streams?': type('number.integer[]').describe(
    'An array of IDs of all the channels in the default stream group.\n\n**Changes**: Before Zulip 10.0 (feature level 330), we sent array\nof dictionaries where each dictionary contained details about a\nsingle stream in the default stream group.\n',
  ),
  '+': 'reject',
})
  .describe('Dictionary containing details of a default channel\ngroup.\n')
  .configure({ ref: 'DefaultChannelGroup' })

export type DefaultChannelGroup = typeof DefaultChannelGroupSchema.infer

export const EmailAddressVisibilitySchema = type('number.integer')
  .describe(
    "The [policy][permission-level] for [which other users][help-email-visibility]\nin this organization can see the user's real email address.\n\n- 1 = Everyone\n- 2 = Members only\n- 3 = Administrators only\n- 4 = Nobody\n- 5 = Moderators only\n\n**Changes**: New in Zulip 7.0 (feature level 163), replacing the\nrealm-level setting.\n\n[permission-level]: /api/roles-and-permissions#permission-levels\n[help-email-visibility]: /help/configure-email-visibility\n",
  )
  .configure({ ref: 'EmailAddressVisibility' })

export type EmailAddressVisibility = typeof EmailAddressVisibilitySchema.infer

export const EmojiBaseSchema = type({
  'emoji_name?': type('string').describe('Name of the emoji.\n'),
  'emoji_code?': type('string').describe(
    'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n',
  ),
  'reaction_type?': type("'unicode_emoji' | 'realm_emoji' | 'zulip_extra_emoji'").describe(
    'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n',
  ),
}).configure({ ref: 'EmojiBase' })

export type EmojiBase = typeof EmojiBaseSchema.infer

export const EmojiReactionSchema = type(EmojiBaseSchema)
  .and(
    type({
      'emoji_code?': 'unknown',
      'emoji_name?': 'unknown',
      'reaction_type?': 'unknown',
      'user_id?': type('number.integer').describe(
        'The ID of the user who added the reaction.\n\n**Changes**: New in Zulip 3.0 (feature level 2), which\ndeprecated the `user` object.\n',
      ),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'EmojiReaction' })

export type EmojiReaction = typeof EmojiReactionSchema.infer

export const EmojiReactionEventSchema = type(EmojiBaseSchema)
  .and(
    type({
      'user_id?': type('number.integer').describe(
        'The ID of the user who added the reaction.\n\n**Changes**: In Zulip 12.0 (feature level 484),\nthe deprecated `user` object field was removed. It contained\nthe following properties: `user_id`, `email`,\n`full_name`, and `is_mirror_dummy`.\n\nPreviously, in Zulip 10.0 (feature level 339), this\nobject was temporarily re-added to support older mobile\nclients, after having been removed in Zulip 10.0\n(feature level 328).\n\nNew in Zulip 3.0 (feature level 2).\n',
      ),
    }),
  )
  .configure({ ref: 'EmojiReactionEvent' })

export type EmojiReactionEvent = typeof EmojiReactionEventSchema.infer

export const MessagesBaseSchema = type({
  'avatar_url?': type('string | null').describe(
    "The URL of the message sender's avatar. Can be `null` only if\nthe current user has access to the sender's real email address\nand `client_gravatar` was `true`.\n\nIf `null`, then the sender has not uploaded an avatar in Zulip,\nand the client can compute the gravatar URL by hashing the\nsender's email address, which corresponds in this case to their\nreal email address.\n\n**Changes**: Before Zulip 7.0 (feature level 163), access to a\nuser's real email address was a realm-level setting. As of this\nfeature level, `email_address_visibility` is a user setting.\n",
  ),
  'client?': type('string').describe(
    'A Zulip "client" string, describing what Zulip client\nsent the message.\n',
  ),
  'content?': type('string').describe(
    "The content/body of the message.\nWhen `apply_markdown` is set, it will be in HTML format.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
  ),
  'content_type?': type('string').describe(
    'The HTTP `content_type` for the message content. This\nwill be `text/html` or `text/x-markdown`, depending on\nwhether `apply_markdown` was set.\n\nSee the help center article on [message formatting](/help/format-your-message-using-markdown) for details on Zulip-flavored Markdown.\n',
  ),
  'display_recipient?': type(
    type('string').describe('The name of the channel the message was received in.\n'),
  )
    .or(
      type(
        type({
          'id?': type('number.integer').describe('ID of the user.\n'),
          'email?': type('string').describe('Zulip API email of the user.\n'),
          'full_name?': type('string').describe('Full name of the user.\n'),
          'is_mirror_dummy?': type('boolean').describe('Whether the user is a mirror dummy.\n'),
          '+': 'reject',
        }),
      )
        .array()
        .describe(
          'An array of dictionaries containing basic data on the users who\nreceived the message.\n',
        ),
    )
    .describe('Data on the recipient of the message. Will be one of the following:\n'),
  'edit_history?': type(
    type({
      'prev_content?': type('string').describe(
        "Only present if message's content was edited.\n\nThe content of the message immediately prior to this\nedit event.\n",
      ),
      'prev_rendered_content?': type('string').describe(
        "Only present if message's content was edited.\n\nThe rendered HTML representation of `prev_content`.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
      ),
      'prev_stream?': type('number.integer').describe(
        "Only present if message's channel was edited.\n\nThe channel ID of the message immediately prior to this\nedit event.\n\n**Changes**: New in Zulip 3.0 (feature level 1).\n",
      ),
      'prev_topic?': type('string').describe(
        "Only present if message's topic was edited.\n\nThe topic of the message immediately prior to this\nedit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\nPreviously, this field was called `prev_subject`;\nclients are recommended to rename `prev_subject` to\n`prev_topic` if present for compatibility with\nolder Zulip servers.\n",
      ),
      'stream?': type('number.integer').describe(
        "Only present if message's channel was edited.\n\nThe ID of the channel containing the message\nimmediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
      ),
      timestamp: type('number.integer').describe('The UNIX timestamp for the edit.\n'),
      'topic?': type('string').describe(
        "Only present if message's topic was edited.\n\nThe topic of the message immediately after this edit event.\n\n**Changes**: New in Zulip 5.0 (feature level 118).\n",
      ),
      user_id: type('number.integer | null').describe(
        'The ID of the user that made the edit.\n\nWill be `null` only for edit history\nevents predating March 2017.\n\nClients can display edit history events where this\nis `null` as modified by either the sender (for content\nedits) or an unknown user (for topic edits).\n',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      'An array of objects, with each object documenting the\nchanges in a previous edit made to the message,\nordered chronologically from most recent to least recent\nedit.\n\nNot present if the message has never been edited or moved,\nor if [viewing message edit history][edit-history-access]\nis not allowed in the organization.\n\nEvery object will contain `user_id` and `timestamp`.\n\nThe other fields are optional, and will be present or not\ndepending on whether the channel, topic, and/or message\ncontent were modified in the edit event. For example, if\nonly the topic was edited, only `prev_topic` and `topic`\nwill be present in addition to `user_id` and `timestamp`.\n\n[edit-history-access]: /help/restrict-message-edit-history-access\n\n**Changes**: In Zulip 10.0 (feature level 284), removed the\n`prev_rendered_content_version` field as it is an internal\nserver implementation detail not used by any client.\n',
    ),
  'id?': type('number.integer').describe(
    'The unique message ID. Messages should always be\ndisplayed sorted by ID.\n',
  ),
  'is_me_message?': type('boolean').describe(
    'Whether the message is a [/me status message][status-messages]\n\n[status-messages]: /help/format-your-message-using-markdown#status-messages\n',
  ),
  'last_edit_timestamp?': type('number.integer').describe(
    "The UNIX timestamp for when the message's content was last edited, in\nUTC seconds.\n\nNot present if the message's content has never been edited.\n\nClients should use this field, rather than parsing the `edit_history`\narray, to display an indicator that the message has been edited.\n\n**Changes**: Prior to Zulip 10.0 (feature level 365), this was the\ntime when the message was last edited or moved.\n",
  ),
  'last_moved_timestamp?': type('number.integer').describe(
    "The UNIX timestamp for when the message was last moved to a different\nchannel or topic, in UTC seconds.\n\nNot present if the message has never been moved, or if the only topic\nmoves for the message are [resolving or unresolving](/help/resolve-a-topic)\nthe message's topic.\n\nClients should use this field, rather than parsing the `edit_history`\narray, to display an indicator that the message has been moved.\n\n**Changes**: New in Zulip 10.0 (feature level 365). Previously,\nparsing the `edit_history` array was required in order to correctly\ndisplay moved message indicators.\n",
  ),
  'reactions?': type(EmojiReactionSchema)
    .array()
    .describe(
      'Data on any [reactions](/help/emoji-reactions) to the message,\nordered chronologically from oldest to newest reaction.\n\n**Changes**: In Zulip 10.0 (feature level 328), the deprecated `user`\nobject was removed from the data for each reaction. It contained the\nfollowing information about the user who added the reaction: `id`,\n`email`, `full_name` and `is_mirror_dummy`.\n',
    ),
  'recipient_id?': type('number.integer').describe(
    'A unique ID for the set of users receiving the\nmessage (either a channel or group of users). Useful primarily\nfor hashing.\n\n**Changes**: In Zulip 12.0 (feature level 482),\n`recipient_id` in 1:1 direct messages changed to a new\nvalue; it still has the semantics of "the 1:1 conversation\nwith a specific user," but the raw value changed due to\ninternal changes.\n\nBefore Zulip 10.0 (feature level 327), `recipient_id`\nwas the same across all incoming 1:1 direct messages. Now, each\nincoming message uniquely shares a `recipient_id` with outgoing\nmessages in the same conversation.\n',
  ),
  'sender_email?': type('string').describe(
    "The Zulip API email address of the message's sender.\n",
  ),
  'sender_full_name?': type('string').describe("The full name of the message's sender.\n"),
  'sender_id?': type('number.integer').describe("The user ID of the message's sender.\n"),
  'sender_realm_str?': type('string').describe(
    'A string identifier for the realm the sender is in. Unique only within\nthe context of a given Zulip server.\n\nE.g. on `example.zulip.com`, this will be `example`.\n',
  ),
  'stream_id?': type('number.integer').describe(
    'Only present for channel messages; the ID of the channel.\n',
  ),
  'subject?': type('string').describe(
    'The `topic` of the message. Currently always `""` for direct messages,\nthough this could change if Zulip adds support for topics in direct\nmessage conversations.\n\nThe field name is a legacy holdover from when topics were\ncalled "subjects" and will eventually change.\n\nFor clients that don\'t support the `empty_topic_name` [client capability][client-capabilities],\nthe empty string value is replaced with the value of `realm_empty_topic_display_name`\nfound in the [POST /register](/api/register-queue) response, for channel messages.\n\n**Changes**: Before Zulip 10.0 (feature level 334), `empty_topic_name`\nclient capability didn\'t exist and empty string as the topic name for\nchannel messages wasn\'t allowed.\n\n[client-capabilities]: /api/register-queue#parameter-client_capabilities\n',
  ),
  'submessages?': type(
    type({
      'msg_type?': type('string').describe('The type of the message.\n'),
      'content?': type('string').describe('The new content of the submessage.\n'),
      'message_id?': type('number.integer').describe(
        'The ID of the message to which the submessage has been added.\n',
      ),
      'sender_id?': type('number.integer').describe('The ID of the user who sent the message.\n'),
      'id?': type('number.integer').describe('The ID of the submessage.\n'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Data used for certain experimental Zulip integrations.\n'),
  'timestamp?': type('number.integer').describe(
    'The UNIX timestamp for when the message was sent,\nin UTC seconds.\n',
  ),
  'topic_links?': type(
    type({
      'text?': type('string').describe('The original link text present in the topic.\n'),
      'url?': type('string').describe('The expanded target url which the link points to.\n'),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      "Data on any links to be included in the `topic`\nline (these are generated by [custom linkification\nfilters](/help/add-a-custom-linkifier) that match content in the\nmessage's topic.)\n\n**Changes**: This field contained a list of urls before\nZulip 4.0 (feature level 46).\n\nNew in Zulip 3.0 (feature level 1). Previously, this field was called\n`subject_links`; clients are recommended to rename `subject_links` to `topic_links`\nif present for compatibility with older Zulip servers.\n",
    ),
  'type?': type('string').describe('The type of the message: `"stream"` or `"private"`.\n'),
})
  .describe('Object containing details of the message.\n')
  .configure({ ref: 'MessagesBase' })

export type MessagesBase = typeof MessagesBaseSchema.infer

export const MessagesEventSchema = type(MessagesBaseSchema)
  .and(
    type({
      'avatar_url?': 'unknown | null',
      'client?': 'unknown',
      'content?': 'unknown',
      'content_type?': 'unknown',
      'display_recipient?': 'unknown',
      'edit_history?': 'unknown',
      'id?': 'unknown',
      'is_me_message?': 'unknown',
      'last_edit_timestamp?': 'unknown',
      'last_moved_timestamp?': 'unknown',
      'reactions?': 'unknown',
      'recipient_id?': 'unknown',
      'sender_email?': 'unknown',
      'sender_full_name?': 'unknown',
      'sender_id?': 'unknown',
      'sender_realm_str?': 'unknown',
      'stream_id?': 'unknown',
      'subject?': 'unknown',
      'submessages?': 'unknown',
      'timestamp?': 'unknown',
      'topic_links?': 'unknown',
      'type?': 'unknown',
      '+': 'reject',
    }),
  )
  .configure({ ref: 'MessagesEvent' })

export type MessagesEvent = typeof MessagesEventSchema.infer

export const ModernPresenceFormatSchema = type({
  'active_timestamp?': type('number.integer').describe(
    'The UNIX timestamp of the last time a client connected\nto Zulip reported that the user was actually present\n(e.g. via focusing a browser window or interacting\nwith a computer running the desktop app).\n\nClients should display users with a current\n`active_timestamp` as fully present.\n',
  ),
  'idle_timestamp?': type('number.integer').describe(
    "The UNIX timestamp of the last time the user had a\nclient connected to Zulip, including idle clients\nwhere the user hasn't interacted with the system\nrecently.\n\nThe Zulip server has no way of distinguishing whether\nan idle web app user is at their computer, but hasn't\ninteracted with the Zulip tab recently, or simply left\ntheir desktop computer on when they left.\n\nThus, clients should display users with a current\n`idle_timestamp` but no current `active_timestamp` as\npotentially present.\n",
  ),
  '+': 'reject',
})
  .describe('`{user_id}`: Presence data (modern format) for the user with\nthe specified ID.\n')
  .configure({ ref: 'ModernPresenceFormat' })

export type ModernPresenceFormat = typeof ModernPresenceFormatSchema.infer

export const LegacyPresenceFormatSchema = type({
  'client?': type('string').describe(
    'The client\'s platform name.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this will\nalways be `"website"` as the server no longer stores which client\nsubmitted presence data.\n',
  ),
  'status?': type("'idle' | 'active'").describe(
    'The status of the user on this client. Will be either `"idle"`\nor `"active"`.\n',
  ),
  'timestamp?': type('number.integer').describe(
    "The UNIX timestamp of when this client sent the user's presence\nto the server with the precision of a second.\n",
  ),
  'pushable?': type('boolean').describe(
    'Whether the client is capable of showing mobile/push notifications\nto the user.\n\nNot present in objects with the `"aggregated"` key.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), always\n`false` when present as the server no longer stores which client\nsubmitted presence data.\n',
  ),
  '+': 'reject',
})
  .describe(
    '`{client_name}` or `"aggregated"`: Object containing the details of the user\'s\npresence.\n\n**Changes**: Starting with Zulip 7.0 (feature level 178), this will always\ncontain two keys, `"website"` and `"aggregated"`, with identical data. The\nserver no longer stores which client submitted presence updates.\n\nPreviously, the `{client_name}` keys for these objects were the names of the\ndifferent clients where the user was logged in, for example `website` or\n`ZulipDesktop`.\n',
  )
  .configure({ ref: 'LegacyPresenceFormat' })

export type LegacyPresenceFormat = typeof LegacyPresenceFormatSchema.infer

export const UserStatusSchema = type({
  'away?': type('boolean').describe(
    'If present, the user has marked themself "away".\n\n**Changes**: Deprecated in Zulip 6.0 (feature level 148);\nstarting with that feature level, `away` is a legacy way to\naccess the user\'s `presence_enabled` setting, with\n`away = !presence_enabled`. To be removed in a future release.\n',
  ),
  'status_text?': type('string').describe(
    "If present, the text content of the user's status message.\n",
  ),
  'emoji_name?': type('string').describe(
    "If present, the name for the emoji to associate with the user's status.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n",
  ),
  'emoji_code?': type('string').describe(
    'If present, a unique identifier, defining the specific emoji codepoint\nrequested, within the namespace of the `reaction_type`.\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
  ),
  'reaction_type?': type("'unicode_emoji' | 'realm_emoji' | 'zulip_extra_emoji'").describe(
    'If present, a string indicating the type of emoji. Each emoji\n`reaction_type` has an independent namespace for values of `emoji_code`.\n\nMust be one of the following values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: New in Zulip 5.0 (feature level 86).\n',
  ),
  '+': 'reject',
}).configure({ ref: 'UserStatus' })

export type UserStatus = typeof UserStatusSchema.infer

export const DraftSchema = type({
  'id?': type('number.integer').describe('The unique ID of the draft.\n'),
  type: type("'' | 'stream' | 'private'").describe(
    'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
  ),
  to: type('number.integer[]').describe(
    'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
  ),
  topic: type('string').describe(
    'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
  ),
  content: type('string').describe('The body of the draft. Should not contain null bytes.\n'),
  'timestamp?': type('number.integer').describe(
    'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
  ),
  '+': 'reject',
})
  .describe('A dictionary for representing a message draft.\n')
  .configure({ ref: 'Draft' })

export type Draft = typeof DraftSchema.infer

export const NavigationViewSchema = type({
  fragment: type('string').describe(
    'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
  ),
  is_pinned: type('boolean').describe(
    'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
  ),
  'name?': type('string | null').describe(
    'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
  ),
  '+': 'reject',
})
  .describe(
    "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
  )
  .configure({ ref: 'NavigationView' })

export type NavigationView = typeof NavigationViewSchema.infer

export const SavedSnippetSchema = type({
  'id?': type('number.integer').describe('The unique ID of the saved snippet.\n'),
  'title?': type('string').describe('The title of the saved snippet.\n'),
  'content?': type('string').describe(
    'The content of the saved snippet in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nClients should insert this content into a message when using\na saved snippet.\n',
  ),
  'date_created?': type('number.integer').describe(
    'The UNIX timestamp for when the saved snippet was created, in\nUTC seconds.\n',
  ),
  '+': 'reject',
})
  .describe('Object containing the details of the saved snippet.\n')
  .configure({ ref: 'SavedSnippet' })

export type SavedSnippet = typeof SavedSnippetSchema.infer

export const ScheduledMessageBaseSchema = type({
  scheduled_message_id: type('number.integer').describe(
    'The unique ID of the scheduled message, which can be used to\nmodify or delete the scheduled message.\n\nThis is different from the unique ID that the message will have\nafter it is sent.\n',
  ),
  type: type("'stream' | 'private'").describe(
    'The type of the scheduled message. Either `"stream"` or `"private"`.\n',
  ),
  to: type('number.integer | number.integer[]').describe(
    "The scheduled message's tentative target audience.\n\nFor channel messages, it will be the unique ID of the target\nchannel. For direct messages, it will be an array with the\ntarget users' IDs.\n",
  ),
  'topic?': type('string').describe(
    'Only present if `type` is `"stream"`.\n\nThe topic for the channel message.\n',
  ),
  content: type('string').describe(
    "The content/body of the scheduled message, in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
  ),
  rendered_content: type('string').describe(
    'The content/body of the scheduled message rendered in HTML.\n',
  ),
  scheduled_delivery_timestamp: type('number.integer').describe(
    'The UNIX timestamp for when the message will be sent\nby the server, in UTC seconds.\n',
  ),
  failed: type('boolean').describe(
    'Whether the server has tried to send the scheduled message\nand it failed to successfully send.\n\nClients that support unscheduling and editing scheduled messages\nshould display scheduled messages with `"failed": true` with an\nindicator that the server failed to send the message at the\nscheduled time, so that the user is aware of the failure and can\nget the content of the scheduled message.\n\n**Changes**: New in Zulip 7.0 (feature level 181).\n',
  ),
  '+': 'reject',
})
  .describe('Object containing details of the scheduled message.\n')
  .configure({ ref: 'ScheduledMessageBase' })

export type ScheduledMessageBase = typeof ScheduledMessageBaseSchema.infer

export const ScheduledMessageSchema = type(ScheduledMessageBaseSchema)
  .and(
    type({
      'scheduled_message_id?': 'unknown',
      'type?': 'unknown',
      'to?': 'unknown',
      'topic?': 'unknown',
      'content?': 'unknown',
      'rendered_content?': 'unknown',
      'scheduled_delivery_timestamp?': 'unknown',
      'failed?': 'unknown',
      '+': 'reject',
    }),
  )
  .configure({ ref: 'ScheduledMessage' })

export type ScheduledMessage = typeof ScheduledMessageSchema.infer

export const ReminderSchema = type({
  reminder_id: type('number.integer').describe(
    'The unique ID of the reminder, which can be used to\ndelete the reminder.\n\nThis is different from the unique ID that the message would have\nafter being sent.\n',
  ),
  type: type("'private'").describe('The type of the reminder. Always set to `"private"`.\n'),
  to: type('number.integer[]').describe(
    'Contains the ID of the user who scheduled the reminder,\nand to which the reminder will be sent.\n',
  ),
  content: type('string').describe(
    "The content/body of the reminder, in [Zulip-flavored Markdown](/help/format-your-message-using-markdown) format.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
  ),
  rendered_content: type('string').describe('The content/body of the reminder rendered in HTML.\n'),
  scheduled_delivery_timestamp: type('number.integer').describe(
    'The UNIX timestamp for when the message will be sent\nby the server, in UTC seconds.\n',
  ),
  failed: type('boolean').describe(
    'Whether the server has tried to send the reminder\nand it failed to successfully send.\n\nClients that support unscheduling reminders\nshould display scheduled messages with `"failed": true` with an\nindicator that the server failed to send the message at the\nscheduled time, so that the user is aware of the failure and can\nget the content of the scheduled message.\n',
  ),
  reminder_target_message_id: type('number.integer').describe(
    'The ID of the message that the reminder is created for.\n',
  ),
  '+': 'reject',
})
  .describe('Object containing details of the scheduled message.\n')
  .configure({ ref: 'Reminder' })

export type Reminder = typeof ReminderSchema.infer

export const GroupPermissionSettingSchema = type({
  'require_system_group?': type('boolean').describe(
    'Whether the setting can only be set to a system user group.\n',
  ),
  'allow_internet_group?': type('boolean').describe(
    'Whether the setting can be set to `role:internet` system group.\n',
  ),
  'allow_nobody_group?': type('boolean').describe(
    'Whether the setting can be set to `role:nobody` system group.\n',
  ),
  'allow_everyone_group?': type('boolean').describe(
    'Whether the setting can be set to `role:everyone` system group.\n\nIf false, guest users cannot exercise this permission even if they are part of\nthe [group-setting value](/api/group-setting-values) for this setting.\n',
  ),
  'default_group_name?': type('string').describe(
    'Name of the default system group for the setting.\n\nFor some group settings, this can be `"group_creator"`. In that\ncase, the default for the setting is an anonymous group whose\nonly member is the group\'s creator.\n\nFor some channel settings, this can be `"channel_creator"`.\nIn that case:\n\n- If the channel\'s [`creator_id`][channel-response] is not `null`, default for the\n  setting is an anonymous group with the channel creator as\n  the only member.\n- If the channel\'s [`creator_id`][channel-response] is `null`, default for the setting\n  is `role:nobody` system group.\n\n**Changes**: In Zulip 12.0 (feature level 427), renamed\n`"stream_creator_or_nobody"` value to `"channel_creator"`.\n\n[channel-response]: /api/get-stream-by-id#response\n',
  ),
  'default_for_system_groups?': type('string | null').describe(
    'Name of the default group for the setting for system groups.\n\nThis is non-null only for group-level settings.\n',
  ),
  'allowed_system_groups?': type('string[]').describe(
    'An array of names of system groups to which the setting can\nbe set to.\n\nIf the list is empty, the setting can be set to system groups\nbased on the other boolean fields.\n\n**Changes**: New in Zulip 8.0 (feature level 225).\n',
  ),
  '+': 'reject',
})
  .describe(
    'Configuration for a group permission setting specifying the groups\nto which the setting can be set to and the default values for the\nsetting.\n\n**Changes**: Removed `allow_owners_group` field in Zulip 10.0 (feature level 326), as we now\nsupport anonymous user groups. Previously, the `role:owners` system group was\nnot offered when `allow_owners_group` was false.\n\nRemoved unnecessary `id_field_name` field in Zulip 10.0 (feature level 326). Previously,\nthis always had the value of `"{setting_name}_id"`; it was an internal implementation\ndetail of the server not intended to be included in the API.\n',
  )
  .configure({ ref: 'GroupPermissionSetting' })

export type GroupPermissionSetting = typeof GroupPermissionSettingSchema.infer

export const UserBaseSchema = type({
  'user_id?': type('number.integer').describe('The unique ID of the user.\n'),
  'delivery_email?': type('string | null').describe(
    "The user's real email address. This value will be `null` if you cannot\naccess user's real email address. For bot users, this field is always\nset to the real email of the bot, because bot users always have\n`email_address_visibility` set to everyone.\n\n**Changes**: Prior to Zulip 7.0 (feature level 163), this field was\npresent only when `email_address_visibility` was restricted and you had\naccess to the user's real email. As of this feature level, this field\nis always present, including the case when `email_address_visibility`\nis set to everyone (and therefore not restricted).\n",
  ),
  'email?': type('string').describe(
    'The Zulip API email address of the user or bot.\n\nIf you do not have permission to view the email address of the target user,\nthis will be a fake email address that is usable for the Zulip API but nothing else.\n',
  ),
  'full_name?': type('string').describe(
    'Full name of the user or bot, used for all display purposes.\n',
  ),
  'date_joined?': type('string').describe(
    'The time when the user joined. For users imported from other\napplications and users created via the API, this is set to the\naccount creation time until the user logs in for the first time,\nafter which it is updated to that login time.\n\nFor imported users, clients can use the `is_imported_stub` flag\nto determine how to display this field: when `is_imported_stub`\nis `true`, the user has not yet logged in and this value is the\naccount creation time during import; when `is_imported_stub` is\n`false`, this value reflects when the user first logged in.\n\n**Changes**: Starting with Zulip 12.0 (feature level 475),\nthis field is updated when an imported stub user or a user created\nvia the API logs in for the first time.\n',
  ),
  'is_active?': type('boolean').describe(
    'A boolean specifying whether the user account has been deactivated.\n',
  ),
  'is_owner?': type('boolean').describe(
    'A boolean specifying whether the user is an organization owner.\nIf true, `is_admin` will also be true.\n\n**Changes**: New in Zulip 3.0 (feature level 8).\n',
  ),
  'is_admin?': type('boolean').describe(
    'A boolean specifying whether the user is an organization administrator.\n',
  ),
  'is_guest?': type('boolean').describe('A boolean specifying whether the user is a guest user.\n'),
  'is_bot?': type('boolean').describe(
    'A boolean specifying whether the user is a bot or full account.\n',
  ),
  'bot_type?': type('number.integer | null').describe(
    "An integer describing the type of bot:\n\n- `null` if the user isn't a bot.\n- `1` for a `Generic` bot.\n- `2` for an `Incoming webhook` bot.\n- `3` for an `Outgoing webhook` bot.\n- `4` for an `Embedded` bot.\n",
  ),
  'bot_owner_id?': type('number.integer | null').describe(
    "If the user is a bot (i.e. `is_bot` is true), then `bot_owner_id`\nis the user ID of the bot's owner (usually, whoever created the bot).\n\nWill be `null` for legacy bots that do not have an owner.\n\n**Changes**: New in Zulip 3.0 (feature level 1). In previous\nversions, there was a `bot_owner` field containing the email\naddress of the bot's owner.\n",
  ),
  'role?': type('100 | 200 | 300 | 400 | 600').describe(
    '[Organization-level role](/api/roles-and-permissions) of the user.\nPossible values are:\n\n- 100 = Organization owner\n- 200 = Organization administrator\n- 300 = Organization moderator\n- 400 = Member\n- 600 = Guest\n\n**Changes**: New in Zulip 4.0 (feature level 59).\n',
  ),
  'timezone?': type('string').describe(
    "The IANA identifier of the user's [profile time zone](/help/change-your-timezone),\nwhich is used primarily to display the user's local time to other users.\n",
  ),
  'avatar_url?': type('string | null').describe(
    "URL for the user's avatar.\n\nWill be `null` if the `client_gravatar`\nquery parameter was set to `true`, the current user has access to\nthis user's real email address, and this user's avatar is hosted by\nthe Gravatar provider (i.e. this user has never uploaded an avatar).\n\n**Changes**: Before Zulip 7.0 (feature level 163), access to a\nuser's real email address was a realm-level setting. As of this\nfeature level, `email_address_visibility` is a user setting.\n\nIn Zulip 3.0 (feature level 18), if the client has the\n`user_avatar_url_field_optional` capability, this will be missing at\nthe server's sole discretion.\n",
  ),
  'avatar_version?': type('number.integer').describe(
    "Version for the user's avatar. Used for cache-busting requests\nfor the user's avatar. Clients generally shouldn't need to use this;\nmost avatar URLs sent by Zulip will already end with `?v={avatar_version}`.\n",
  ),
  'is_imported_stub?': type('boolean').describe(
    "Indicates whether this user object is a stub account imported from\nanother chat system. Stub accounts are used to represent the senders\nfor imported messages. Stub accounts can be converted to regular Zulip\naccounts when the user starts using Zulip, preserving that imported\nuser's message history.\n\n**Changes**: New in Zulip 12.0 (feature level 433).\n",
  ),
  'is_deleted?': type('boolean').describe(
    'A boolean specifying whether the user has been permanently\ndeleted. Deleted users are a subset of deactivated users\n(`is_active=false`) who have had their account data removed.\n\nThis field is only present when `true`.\n\n**Changes**: New in Zulip 12.0 (feature level 490).\n',
  ),
})
  .describe(
    'A dictionary containing basic data on a given Zulip user.\n\n**Changes**: Removed `is_billing_admin` field in Zulip 10.0 (feature level 363), as it was\nreplaced by the `can_manage_billing_group` realm setting.\n',
  )
  .configure({ ref: 'UserBase' })

export type UserBase = typeof UserBaseSchema.infer

export const ProfileDataSchema = type({
  '[string]': type({
    'value?': type('string').describe("User's personal value for this custom profile field.\n"),
    'rendered_value?': type('string').describe(
      "The `value` rendered in HTML. Will only be present for\ncustom profile field types that support Markdown rendering.\n\nThis user-generated HTML content should be rendered\nusing the same CSS and client-side security protections\nas are used for message content.\n\nSee [Markdown message formatting](/api/message-formatting) for details on Zulip's HTML format.\n",
    ),
    '+': 'reject',
  }).describe(
    '`{id}`: Object with data about what value the user filled in the custom\nprofile field with that ID.\n',
  ),
})
  .describe(
    "Only present if `is_bot` is false; bots can't have custom profile fields.\n\nA dictionary containing custom profile field data for the user. Each entry\nmaps the integer ID of a custom profile field in the organization to a\ndictionary containing the user's data for that field. Generally the data\nincludes just a single `value` key; for those custom profile fields\nsupporting Markdown, a `rendered_value` key will also be present.\n",
  )
  .configure({ ref: 'ProfileData' })

export type ProfileData = typeof ProfileDataSchema.infer

export const UserSchema = type(UserBaseSchema)
  .and(
    type({
      'user_id?': 'unknown',
      'delivery_email?': 'unknown | null',
      'email?': 'unknown',
      'full_name?': 'unknown',
      'date_joined?': 'unknown',
      'is_active?': 'unknown',
      'is_owner?': 'unknown',
      'is_admin?': 'unknown',
      'is_guest?': 'unknown',
      'is_bot?': 'unknown',
      'bot_type?': 'unknown | null',
      'bot_owner_id?': 'unknown | null',
      'role?': 'unknown',
      'timezone?': 'unknown',
      'avatar_url?': 'unknown | null',
      'avatar_version?': 'unknown',
      'is_imported_stub?': 'unknown',
      'is_deleted?': 'unknown',
      'profile_data?': ProfileDataSchema,
      '+': 'reject',
    }),
  )
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ProfileDataUpdateSchema = type({
  id: type('number.integer').describe('The ID of the custom profile field to update.\n'),
  value: type(
    type('string | null').describe(
      'A string value that matches the [type of the custom profile\nfield](/help/custom-profile-fields#profile-field-types), e.g., if the\nprofile field type is a link then the string must be a URL.\n',
    ),
  )
    .or(
      type('number.integer[]').describe(
        'An array of integer user IDs, which is for the **Users** type of\n[custom profile field](/help/custom-profile-fields#profile-field-types).\n',
      ),
    )
    .describe(
      'The new value for the user of the specified custom profile field.\n\nIf null, then any value already set for the specified custom\nprofile field will be removed.\n',
    ),
  '+': 'reject',
}).configure({ ref: 'ProfileDataUpdate' })

export type ProfileDataUpdate = typeof ProfileDataUpdateSchema.infer

export const ChannelFolderSchema = type({
  'id?': type('number.integer').describe('The unique ID of the channel folder.\n'),
  'name?': type('string').describe('The name of the channel folder.\n'),
  'order?': type('number.integer').describe(
    'This value determines in which order the channel folder should be\ndisplayed in the UI. The value is 0 indexed, and a channel folder with\na lower value should be displayed before channel folders with higher\nvalues.\n\n**Changes**: New in Zulip 11.0 (feature level 414).\n',
  ),
  'date_created?': type('number.integer | null').describe(
    'The UNIX timestamp for when the channel folder was created,\nin UTC seconds.\n',
  ),
  'creator_id?': type('number.integer | null').describe(
    'The ID of the user who created the channel folder.\n',
  ),
  'description?': type('string').describe(
    "The description of the channel folder. Can be an empty string.\n\nSee [Markdown message formatting](/api/message-formatting) for details\non Zulip's HTML format.\n",
  ),
  'rendered_description?': type('string').describe(
    'The description of the channel folder rendered as HTML, intended to be\nused for UI that displays the channel folder description.\n\nClients should use the standard Zulip rendered_markdown CSS when\ndisplaying this content so that emoji, LaTeX, and other syntax work\ncorrectly. And any client-side security logic for user-generated\nmessage content should be applied when displaying this HTML as though\nit were the body of a Zulip message.\n',
  ),
  'is_archived?': type('boolean').describe('Whether the channel folder is archived or not.\n'),
  '+': 'reject',
})
  .describe("Object containing the channel folder's attributes.\n")
  .configure({ ref: 'ChannelFolder' })

export type ChannelFolder = typeof ChannelFolderSchema.infer

export const JsonResponseBaseSchema = type({ 'result?': 'string' }).configure({
  ref: 'JsonResponseBase',
})

export type JsonResponseBase = typeof JsonResponseBaseSchema.infer

export const JsonSuccessBaseSchema = type(JsonResponseBaseSchema)
  .and(
    type({
      result: "'success'",
      msg: 'string',
      'ignored_parameters_unsupported?': IgnoredParametersUnsupportedSchema,
    }),
  )
  .describe(
    '**Changes**: As of Zulip 7.0 (feature level 167), if any\nparameters sent in the request are not supported by this\nendpoint, a successful JSON response will include an\n[`ignored_parameters_unsupported`][ignored_params] array.\n\nA typical successful JSON response may look like:\n\n[ignored_params]: /api/rest-error-handling#ignored-parameters\n',
  )
  .configure({ ref: 'JsonSuccessBase' })

export type JsonSuccessBase = typeof JsonSuccessBaseSchema.infer

export const JsonSuccessSchema = type(JsonSuccessBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'ignored_parameters_unsupported?': 'unknown',
      '+': 'reject',
    }),
  )
  .configure({ ref: 'JsonSuccess' })

export type JsonSuccess = typeof JsonSuccessSchema.infer

export const IgnoredParametersBaseSchema = type(JsonResponseBaseSchema)
  .and(
    type({
      result: "'success'",
      msg: 'string',
      'ignored_parameters_unsupported?': IgnoredParametersUnsupportedSchema,
    }),
  )
  .configure({ ref: 'IgnoredParametersBase' })

export type IgnoredParametersBase = typeof IgnoredParametersBaseSchema.infer

export const IgnoredParametersSuccessSchema = type(IgnoredParametersBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'ignored_parameters_unsupported?': 'unknown',
      '+': 'reject',
    }),
  )
  .describe(
    '**Changes**: The [`ignored_parameters_unsupported`][ignored_params]\narray was added as a possible return value for all REST API endpoint\nJSON success responses in Zulip 7.0 (feature level 167).\n\nPreviously, it was added to\n[`POST /users/me/subscriptions/properties`](/api/update-subscription-settings)\nin Zulip 5.0 (feature level 111) and to\n[`PATCH /realm/user_settings_defaults`](/api/update-realm-user-settings-defaults)\nin Zulip 5.0 (feature level 96). The feature was introduced in Zulip 5.0\n(feature level 78) as a return value for the\n[`PATCH /settings`](/api/update-settings) endpoint.\n\nA typical successful JSON response with ignored parameters may look like:\n\n[ignored_params]: /api/rest-error-handling#ignored-parameters\n',
  )
  .configure({ ref: 'IgnoredParametersSuccess' })

export type IgnoredParametersSuccess = typeof IgnoredParametersSuccessSchema.infer

export const ApiKeyResponseSchema = type(JsonSuccessBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'ignored_parameters_unsupported?': 'unknown',
      api_key: type('string').describe(
        'The API key that can be used to authenticate as the requested user.\n',
      ),
      email: type('string').describe('The email address of the user who owns the API key.\n'),
      'user_id?': type('number.integer').describe(
        'The unique ID of the user who owns the API key.\n\n**Changes**: New in Zulip 7.0 (feature level 171).\n',
      ),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'ApiKeyResponse' })

export type ApiKeyResponse = typeof ApiKeyResponseSchema.infer

export const CodedErrorBaseSchema = type(JsonResponseBaseSchema)
  .and(
    type({
      result: "'error'",
      msg: 'string',
      code: type('string').describe('A string that identifies the error.\n'),
    }),
  )
  .configure({ ref: 'CodedErrorBase' })

export type CodedErrorBase = typeof CodedErrorBaseSchema.infer

export const CodedErrorSchema = type(CodedErrorBaseSchema)
  .and(type({ 'result?': 'unknown', 'msg?': 'unknown', 'code?': 'unknown', '+': 'reject' }))
  .configure({ ref: 'CodedError' })

export type CodedError = typeof CodedErrorSchema.infer

export const BadEventQueueIdErrorSchema = type(CodedErrorBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'code?': 'unknown',
      'queue_id?': type('string').describe('The string that identifies the invalid event queue.\n'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'BadEventQueueIdError' })

export type BadEventQueueIdError = typeof BadEventQueueIdErrorSchema.infer

export const InvalidMessageErrorSchema = type(CodedErrorBaseSchema)
  .and(type({ 'result?': 'unknown', 'msg?': 'unknown', 'code?': 'unknown', '+': 'reject' }))
  .configure({ ref: 'InvalidMessageError' })

export type InvalidMessageError = typeof InvalidMessageErrorSchema.infer

export const InvalidChannelErrorSchema = type(CodedErrorBaseSchema)
  .and(type({ 'result?': 'unknown', 'msg?': 'unknown', 'code?': 'unknown', '+': 'reject' }))
  .configure({ ref: 'InvalidChannelError' })

export type InvalidChannelError = typeof InvalidChannelErrorSchema.infer

export const NonExistingChannelNameErrorSchema = type(CodedErrorBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'code?': 'unknown',
      'stream?': type('string').describe('The name of the channel that could not be found.\n'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'NonExistingChannelNameError' })

export type NonExistingChannelNameError = typeof NonExistingChannelNameErrorSchema.infer

export const NonExistingChannelIdErrorSchema = type(CodedErrorBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'code?': 'unknown',
      'stream_id?': type('number.integer').describe('The channel ID that could not be found.\n'),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'NonExistingChannelIdError' })

export type NonExistingChannelIdError = typeof NonExistingChannelIdErrorSchema.infer

export const InvalidApiKeyErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      '### Invalid API key\n\nA typical failed JSON response for when the API key is invalid.\n',
    ),
  )
  .configure({ ref: 'InvalidApiKeyError' })

export type InvalidApiKeyError = typeof InvalidApiKeyErrorSchema.infer

export const InvitationFailedErrorSchema = type(CodedErrorBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'code?': 'unknown',
      'errors?': type(type('string | boolean').array())
        .array()
        .describe(
          'An array of arrays of length 3, where each inner array consists of (a) an email\naddress that was skipped while sending invitations, (b) the corresponding error\nmessage, and (c) a boolean which is `true` when the email address already uses Zulip\nand the corresponding user is deactivated in the organization.\n',
        ),
      'sent_invitations?': type('boolean').describe(
        'A boolean specifying whether any invitations were sent.\n',
      ),
      'daily_limit_reached?': type('boolean').describe(
        'A boolean specifying whether the limit on the number of invitations that can\nbe sent in the organization in a day has been reached.\n',
      ),
      'license_limit_reached?': type('boolean').describe(
        'A boolean specifying whether the organization have enough unused Zulip licenses\nto invite specified number of users.\n',
      ),
      '+': 'reject',
    }),
  )
  .configure({ ref: 'InvitationFailedError' })

export type InvitationFailedError = typeof InvitationFailedErrorSchema.infer

export const MissingArgumentErrorSchema = type(CodedErrorBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'code?': 'unknown',
      'var_name?': type('string').describe(
        'It contains the information about the missing parameter.\n',
      ),
      '+': 'reject',
    }).describe(
      '### Missing request parameter\n\nA typical failed JSON response for when a required request parameter\nis not supplied.\n\nThe value of `var_name` contains information about the missing parameter.\n',
    ),
  )
  .configure({ ref: 'MissingArgumentError' })

export type MissingArgumentError = typeof MissingArgumentErrorSchema.infer

export const IncompatibleParametersErrorSchema = type(CodedErrorBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'code?': 'unknown',
      'parameters?': type('string').describe(
        'A string containing the parameters, separated by commas,\nthat are incompatible.\n',
      ),
      '+': 'reject',
    }).describe(
      '### Incompatible request parameters\n\nA typical failed JSON response for when two or more, optional\nparameters are supplied that are incompatible with each other.\n\nThe value of `parameters` in the response is string containing\nthe parameters, separated by commas, that are incompatible.\n',
    ),
  )
  .configure({ ref: 'IncompatibleParametersError' })

export type IncompatibleParametersError = typeof IncompatibleParametersErrorSchema.infer

export const UserNotAuthorizedErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      '### User not authorized for query\n\nA typical failed JSON response for when the user is not authorized for\na query.\n',
    ),
  )
  .configure({ ref: 'UserNotAuthorizedError' })

export type UserNotAuthorizedError = typeof UserNotAuthorizedErrorSchema.infer

export const UserDeactivatedErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      "### User account deactivated\n\nA typical failed json response for when user's account is deactivated.\n\n**Changes**: As of Zulip 5.0 (feature level 76), these errors use the\nHTTP 401 status code. Before this feature level, they used the HTTP 403\nstatus code.\n",
    ),
  )
  .configure({ ref: 'UserDeactivatedError' })

export type UserDeactivatedError = typeof UserDeactivatedErrorSchema.infer

export const RateLimitedErrorSchema = type(CodedErrorBaseSchema)
  .and(
    type({
      'result?': 'unknown',
      'msg?': 'unknown',
      'code?': 'unknown',
      'retry-after?': type('number.integer').describe(
        'How many seconds the client must wait before making\nadditional requests.\n',
      ),
      '+': 'reject',
    }).describe(
      '### Rate limit exceeded\n\nA typical failed JSON response for when a rate limit is exceeded.\nZulip sets a few [HTTP response headers][rate-limit-headers]\nto help with preventing rate limit errors.\n\nThe value of `retry-after` in the response indicates how many\nseconds the client must wait before making additional requests.\n\n**Changes**: Before Zulip 4.0 (feature level 36), the `code` key\nwas not present in rate limit errors.\n\n[rate-limit-headers]: /api/http-headers#rate-limiting-response-headers\n',
    ),
  )
  .configure({ ref: 'RateLimitedError' })

export type RateLimitedError = typeof RateLimitedErrorSchema.infer

export const RealmDeactivatedErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      "### Realm deactivated\n\nA typical failed json response for when user's organization is deactivated.\n\n**Changes**: As of Zulip 5.0 (feature level 76), these errors use the\nHTTP 401 status code. Before this feature level, they used the HTTP 403\nstatus code.\n",
    ),
  )
  .configure({ ref: 'RealmDeactivatedError' })

export type RealmDeactivatedError = typeof RealmDeactivatedErrorSchema.infer

export const InvalidPushDeviceTokenErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      '## Invalid push device token\n\nA typical failed JSON response for when the push device token is not\nrecognized by the Zulip server:\n',
    ),
  )
  .configure({ ref: 'InvalidPushDeviceTokenError' })

export type InvalidPushDeviceTokenError = typeof InvalidPushDeviceTokenErrorSchema.infer

export const InvalidRemotePushDeviceTokenErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      '## Invalid push device token\n\nA typical failed JSON response for when the push device token is not recognized\nby the push notification bouncer:\n',
    ),
  )
  .configure({ ref: 'InvalidRemotePushDeviceTokenError' })

export type InvalidRemotePushDeviceTokenError = typeof InvalidRemotePushDeviceTokenErrorSchema.infer

export const NoActivePushDeviceErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      '## No active push device\n\nA typical failed JSON response for when no registered device is available\nfor the user (and `push_account_id`) to receive a push notification.\n',
    ),
  )
  .configure({ ref: 'NoActivePushDeviceError' })

export type NoActivePushDeviceError = typeof NoActivePushDeviceErrorSchema.infer

export const FailedToConnectBouncerErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      '## Failed to connect bouncer\n\nA typical failed JSON response for when a network error occurs\nwhile the server attempts to connect to the bouncer server.\n',
    ),
  )
  .configure({ ref: 'FailedToConnectBouncerError' })

export type FailedToConnectBouncerError = typeof FailedToConnectBouncerErrorSchema.infer

export const InternalBouncerServerErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      '## Internal bouncer server error\n\nA typical failed JSON response for when a 5xx error occurs on the bouncer server.\n',
    ),
  )
  .configure({ ref: 'InternalBouncerServerError' })

export type InternalBouncerServerError = typeof InternalBouncerServerErrorSchema.infer

export const PushNotificationAdminActionRequiredErrorSchema = type(CodedErrorSchema)
  .and(
    type('unknown').describe(
      '## Admin action required\n\nA typical failed JSON response for when there is a push notification\nconfiguration issue on the server, such as invalid credentials,\nan expired plan, or an unregistered organization. Admin action is required.\n',
    ),
  )
  .configure({ ref: 'PushNotificationAdminActionRequiredError' })

export type PushNotificationAdminActionRequiredError =
  typeof PushNotificationAdminActionRequiredErrorSchema.infer

export const EventTypesSchema = type('string[]')
  .describe(
    'A JSON-encoded array indicating which types of events you\'re interested\nin. Values that you might find useful include:\n\n- **message** (messages)\n- **subscription** (changes in your subscriptions)\n- **realm_user** (changes to users in the organization and\n  their properties, such as their name).\n\nIf you do not specify this parameter, you will receive all\nevents, and have to filter out the events not relevant to\nyour client in your client code. For most applications, one\nis only interested in messages, so one specifies:\n`"event_types": ["message"]`\n\nEvent types not supported by the server are ignored, in order to simplify\nthe implementation of client apps that support multiple server versions.\n',
  )
  .configure({ ref: 'Event_types' })

export type EventTypes = typeof EventTypesSchema.infer

export const NarrowSchema = type('string[][]')
  .describe(
    'A JSON-encoded array of arrays of length 2 indicating the\n[narrow filter(s)](/api/construct-narrow) for which you\'d\nlike to receive events for.\n\nFor example, to receive events for direct messages (including\ngroup direct messages) received by the user, one can use\n`"narrow": [["is", "dm"]]`.\n\nUnlike the API for [fetching messages](/api/get-messages),\nthis narrow parameter is simply a filter on messages that the\nuser receives through their channel subscriptions (or because\nthey are a recipient of a direct message).\n\nThis means that a client that requests a `narrow` filter of\n`[["channel", "Denmark"]]` will receive events for new messages\nsent to that channel while the user is subscribed to that\nchannel. The client will not receive any message events at all\nif the user is not subscribed to `"Denmark"`.\n\nNewly created bot users are not usually subscribed to any\nchannels, so bots using this API need to be\n[subscribed](/api/subscribe) to any channels whose messages\nyou\'d like them to process using this endpoint.\n\nSee the `all_public_streams` parameter for how to process all\npublic channel messages in an organization.\n\n**Changes**: See [changes section](/api/construct-narrow#changes)\nof search/narrow filter documentation.\n',
  )
  .configure({ ref: 'Narrow' })

export type Narrow = typeof NarrowSchema.infer

export const AllPublicChannelsSchema = type('boolean')
  .describe(
    "Whether you would like to request message events from all public\nchannels. Useful for workflow bots that you'd like to see all new messages\nsent to public channels. (You can also subscribe the user to private channels).\n",
  )
  .configure({ ref: 'AllPublicChannels' })

export type AllPublicChannels = typeof AllPublicChannelsSchema.infer

export const RequiredContentSchema = type('string')
  .describe(
    'The content of the message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n',
  )
  .configure({ ref: 'RequiredContent' })

export type RequiredContent = typeof RequiredContentSchema.infer

export const OptionalContentSchema = type('string')
  .describe(
    "The updated content of the target message.\n\nClients should use the `max_message_length` returned by the\n[`POST /register`](/api/register-queue) endpoint to determine\nthe maximum message size.\n\nNote that a message's content and channel cannot be changed at the\nsame time, so sending both `content` and `stream_id` parameters will\nthrow an error.\n",
  )
  .configure({ ref: 'OptionalContent' })

export type OptionalContent = typeof OptionalContentSchema.infer

export const HistoryPublicToSubscribersSchema = type('boolean')
  .describe(
    "Whether the channel's message history should be available to\nnewly subscribed members, or users can only access messages\nthey actually received while subscribed to the channel.\n\nCorresponds to the shared history option for\n[private channels](/help/channel-permissions#private-channels).\n",
  )
  .configure({ ref: 'HistoryPublicToSubscribers' })

export type HistoryPublicToSubscribers = typeof HistoryPublicToSubscribersSchema.infer

export const PrincipalsSchema = type('string[] | number.integer[]')
  .describe(
    'A list of user IDs (preferred) or Zulip API email\naddresses of the users to be subscribed to or unsubscribed\nfrom the channels specified in the `subscriptions` parameter.\n\nIf not provided, then the requesting user/bot will be\nsubscribed/unsubscribed from the specified channels.\n\n**Changes**: Before Zulip 3.0 (feature level 9), only the\nZulip API email address string format was supported.\n',
  )
  .configure({ ref: 'Principals' })

export type Principals = typeof PrincipalsSchema.infer

export const ReactionTypeSchema = type('string')
  .describe(
    'A string indicating the type of emoji. Each emoji `reaction_type`\nhas an independent namespace for values of `emoji_code`.\n\nIf an API client is adding/removing a vote on an existing reaction,\nit should pass this parameter using the value the server provided\nfor the existing reaction for specificity. Supported values:\n\n- `unicode_emoji` : In this namespace, `emoji_code` will be a\n  dash-separated hex encoding of the sequence of Unicode codepoints\n  that define this emoji in the Unicode specification.\n\n- `realm_emoji` : In this namespace, `emoji_code` will be the ID of\n  the uploaded [custom emoji](/help/custom-emoji).\n\n- `zulip_extra_emoji` : These are special emoji included with Zulip.\n  In this namespace, `emoji_code` will be the name of the emoji (e.g.\n  "zulip").\n\n**Changes**: In Zulip 3.0 (feature level 2), this parameter became\noptional for [custom emoji](/help/custom-emoji);\npreviously, this endpoint assumed `unicode_emoji` if this\nparameter was not specified.\n',
  )
  .configure({ ref: 'ReactionType' })

export type ReactionType = typeof ReactionTypeSchema.infer

export const EmojiCodeSchema = type('string')
  .describe(
    'A unique identifier, defining the specific emoji codepoint requested,\nwithin the namespace of the `reaction_type`.\n\nFor most API clients, you won\'t need this, but it\'s important\nfor Zulip apps to handle rare corner cases when\nadding/removing votes on an emoji reaction added previously by\nanother user.\n\nIf the existing reaction was added when the Zulip server was\nusing a previous version of the emoji data mapping between\nUnicode codepoints and human-readable names, sending the\n`emoji_code` in the data for the original reaction allows the\nZulip server to correctly interpret your upvote as an upvote\nrather than a reaction with a "different" emoji.\n',
  )
  .configure({ ref: 'EmojiCode' })

export type EmojiCode = typeof EmojiCodeSchema.infer

export const MessageRetentionDaysSchema = type('string | number.integer')
  .describe(
    'Number of days that messages sent to this channel will be stored\nbefore being automatically deleted by the [message retention\npolicy](/help/message-retention-policy). Two special string format\nvalues are supported:\n\n- `"realm_default"`: Return to the organization-level setting.\n- `"unlimited"`: Retain messages forever.\n\n**Changes**: Prior to Zulip 5.0 (feature level 91), retaining\nmessages forever was encoded using `"forever"` instead of\n`"unlimited"`.\n\nNew in Zulip 3.0 (feature level 17).\n',
  )
  .configure({ ref: 'MessageRetentionDays' })

export type MessageRetentionDays = typeof MessageRetentionDaysSchema.infer

export const SendNewSubscriptionMessagesSchema = type('boolean')
  .describe(
    'Whether any other users newly subscribed via this request should be\nsent a direct message, from Notification Bot, notifying them about their\nnew subscription.\n\nNo direct messages are sent for any channels that are created as part of\nthis request, regardless of the value of this parameter.\n\nThe server will never send direct messages when the total number of users\nwho were subscribed to channels in this request was more than the value\nof `max_bulk_subscription_messages`, which is available in the [`POST\n/register`](/api/register-queue) response.\n\n**Changes**: Before Zulip 11.0 (feature level 397), new subscribers\nwere always sent a Notification Bot direct message, which was unduly\nexpensive when bulk-subscribing thousands of users to a channel.\n',
  )
  .configure({ ref: 'SendNewSubscriptionMessages' })

export type SendNewSubscriptionMessages = typeof SendNewSubscriptionMessagesSchema.infer

export const LinkifierPatternSchema = type('string')
  .describe(
    'The [Python regular\nexpression](https://docs.python.org/3/howto/regex.html) that should\ntrigger the linkifier.\n',
  )
  .configure({ ref: 'LinkifierPattern' })

export type LinkifierPattern = typeof LinkifierPatternSchema.infer

export const LinkifierURLTemplateSchema = type('string')
  .describe(
    "The [RFC 6570](https://www.rfc-editor.org/rfc/rfc6570.html)\ncompliant URL template used for the link.\nIf you used named groups in `pattern`, you can insert their\ncontent here with `{name_of_group}`.\n\n**Changes**: New in Zulip 7.0 (feature level 176). This replaced\nthe `url_format_string` parameter, which was a format string in which\nnamed groups' content could be inserted with `%(name_of_group)s`.\n",
  )
  .configure({ ref: 'LinkifierURLTemplate' })

export type LinkifierURLTemplate = typeof LinkifierURLTemplateSchema.infer

export const SubscriptionPropertySchema = type(
  "'color' | 'is_muted' | 'in_home_view' | 'pin_to_top' | 'desktop_notifications' | 'audible_notifications' | 'push_notifications' | 'email_notifications' | 'wildcard_mentions_notify' | 'web_left_sidebar_topics_order'",
)
  .describe(
    'One of the channel properties described below:\n\n- `"color"`: The hex value of the user\'s display color for the channel.\n\n- `"is_muted"`: Whether the channel is [muted](/help/mute-a-channel).<br>\n  **Changes**: As of Zulip 6.0 (feature level 139), updating either\n  `"is_muted"` or `"in_home_view"` generates two [subscription update\n  events](/api/get-events#subscription-update), one for each property,\n  that are sent to clients. Prior to this feature level, updating either\n  property only generated a subscription update event for\n  `"in_home_view"`. <br>\n  Prior to Zulip 2.1.0, this feature was represented\n  by the more confusingly named `"in_home_view"` (with the\n  opposite value: `in_home_view=!is_muted`); for\n  backwards-compatibility, modern Zulip still accepts that property.\n\n- `"pin_to_top"`: Whether to pin the channel at the top of the channel list.\n\n- `"desktop_notifications"`: Whether to show desktop notifications\n  for all messages sent to the channel.\n\n- `"audible_notifications"`: Whether to play a sound\n  notification for all messages sent to the channel.\n\n- `"push_notifications"`: Whether to trigger a mobile push\n  notification for all messages sent to the channel.\n\n- `"email_notifications"`: Whether to trigger an email\n  notification for all messages sent to the channel.\n\n- `"wildcard_mentions_notify"`: Whether wildcard mentions trigger\n  notifications as though they were personal mentions in this channel.\n\n- `"web_left_sidebar_topics_order"`: Whether the web/desktop\n  application\'s left sidebar lists the channel\'s resolved topics\n  after its unresolved ones: 0 to follow the user\'s\n  `web_left_sidebar_topics_order` setting, 1 for all topics in\n  order of recent activity, 2 for resolved topics after unresolved\n  topics.<br>\n  **Changes**: New in Zulip 14.0 (feature level 525).\n',
  )
  .configure({ ref: 'SubscriptionProperty' })

export type SubscriptionProperty = typeof SubscriptionPropertySchema.infer

export const SubscriptionPropertyValueSchema = type(
  type(type('boolean').describe('The new boolean value for the specified property.\n')).or(
    type('number.integer').describe('The new integer value for the specified property.\n'),
  ),
)
  .or(type('string').describe("The hex value of the user's display color for the channel.\n"))
  .describe(
    'The new value of the property being modified.\n\nIf the property is `"color"`, then `value` is a string\nrepresenting the hex value of the user\'s display\ncolor for the channel. If the property is\n`"web_left_sidebar_topics_order"`, then `value` is an integer.\nFor all other above properties, `value` is a boolean.\n\n**Changes**: Integer values are new in Zulip 14.0 (feature level 525).\n',
  )
  .configure({ ref: 'SubscriptionPropertyValue' })

export type SubscriptionPropertyValue = typeof SubscriptionPropertyValueSchema.infer

export const UserGroupIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const QueueIdParamsSchema = resolver(type('string'))
export const ChannelIdInPathParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const ClientGravatarParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const MessageIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const UserIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const MutedUserIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const IncludeSubscribersParamsSchema = resolver(type("'true' | 'false' | 'partial'"))
export const IncludeCustomProfileFieldsParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const DirectMemberOnlyParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ChannelFolderIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const BotIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)
export const CustomProfileFieldIdParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  }),
)

export const BasicAuthSecurityScheme = {
  type: 'http',
  scheme: 'basic',
  description:
    "Basic authentication, with the user's email as the username, and the API\nkey as the password. The API key can be fetched using the\n`/fetch_api_key` or `/dev_fetch_api_key` endpoints.\n",
}

export const UpdateUserRequestBody = {
  required: false,
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        type({
          'full_name?': type('string').describe(
            "The user's full name.\n\n**Changes**: Removed unnecessary JSON-encoding of this parameter in\nZulip 5.0 (feature level 106).\n",
          ),
          'role?': type('number.integer').describe(
            'New [role](/api/roles-and-permissions) for the user. Roles are encoded as:\n\n- Organization owner: 100\n- Organization administrator: 200\n- Organization moderator: 300\n- Member: 400\n- Guest: 600\n\nOnly organization owners can add or remove the owner role.\n\nThe owner role cannot be removed from the only organization owner.\n\n**Changes**: New in Zulip 3.0 (feature level 8), replacing the previous\npair of `is_admin` and `is_guest` boolean parameters. Organization moderator\nrole added in Zulip 4.0 (feature level 60).\n',
          ),
          'profile_data?': type(ProfileDataUpdateSchema)
            .array()
            .describe(
              'An array of objects describing updates to the [custom profile\nfield](/help/custom-profile-fields) data for the user.\n',
            ),
          'new_email?': type('string').describe(
            'New email address for the user. Requires the user making the request\nto be an organization owner and additionally have the `.can_change_user_emails`\nspecial permission.\n\n**Changes**: New in Zulip 10.0 (feature level 285).\n',
          ),
        }),
      ),
      encoding: {
        role: { contentType: 'application/json' },
        profile_data: { contentType: 'application/json' },
      },
    },
  },
}

export const SimpleSuccessResponse = {
  description: 'Success.',
  content: { 'application/json': { schema: resolver(JsonSuccessSchema) } },
}
export const SuccessIgnoredParametersResponse = {
  description: 'Success.',
  content: { 'application/json': { schema: resolver(IgnoredParametersSuccessSchema) } },
}
