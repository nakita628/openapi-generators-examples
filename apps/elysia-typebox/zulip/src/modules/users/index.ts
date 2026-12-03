import { Elysia } from 'elysia'
import {
  CanAdministerChannelGroupSchema,
  CanCreateTopicGroupSchema,
  CanDeleteAnyMessageGroupSchema,
  CanDeleteOwnMessageGroupSchema,
  CanMoveMessagesOutOfChannelGroupSchema,
  CanMoveMessagesWithinChannelGroupSchema,
  CanRemoveSubscribersGroupSchema,
  CanResolveTopicsGroupSchema,
  CanSendMessageGroupSchema,
  CanSubscribeGroupSchema,
  ChannelCanAddSubscribersGroupSchema,
  CodedErrorSchema,
  CodedErrorBaseSchema,
  DefaultPushNotificationsSchema,
  FolderIdSchema,
  GroupSettingValueSchema,
  IgnoredParametersBaseSchema,
  IgnoredParametersSuccessSchema,
  IgnoredParametersUnsupportedSchema,
  InvalidChannelErrorSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
  LegacyPresenceFormatSchema,
  ModernPresenceFormatSchema,
  NonExistingChannelNameErrorSchema,
  ProfileDataSchema,
  ProfileDataUpdateSchema,
  SubscriptionSchema,
  SubscriptionPropertySchema,
  SubscriptionPropertyValueSchema,
  TopicsPolicySchema,
  UserSchema,
  UserBaseSchema,
  UserStatusSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    CanAdministerChannelGroup: CanAdministerChannelGroupSchema,
    CanCreateTopicGroup: CanCreateTopicGroupSchema,
    CanDeleteAnyMessageGroup: CanDeleteAnyMessageGroupSchema,
    CanDeleteOwnMessageGroup: CanDeleteOwnMessageGroupSchema,
    CanMoveMessagesOutOfChannelGroup: CanMoveMessagesOutOfChannelGroupSchema,
    CanMoveMessagesWithinChannelGroup: CanMoveMessagesWithinChannelGroupSchema,
    CanRemoveSubscribersGroup: CanRemoveSubscribersGroupSchema,
    CanResolveTopicsGroup: CanResolveTopicsGroupSchema,
    CanSendMessageGroup: CanSendMessageGroupSchema,
    CanSubscribeGroup: CanSubscribeGroupSchema,
    ChannelCanAddSubscribersGroup: ChannelCanAddSubscribersGroupSchema,
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    DefaultPushNotifications: DefaultPushNotificationsSchema,
    FolderId: FolderIdSchema,
    GroupSettingValue: GroupSettingValueSchema,
    IgnoredParametersBase: IgnoredParametersBaseSchema,
    IgnoredParametersSuccess: IgnoredParametersSuccessSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    InvalidChannelError: InvalidChannelErrorSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
    LegacyPresenceFormat: LegacyPresenceFormatSchema,
    ModernPresenceFormat: ModernPresenceFormatSchema,
    NonExistingChannelNameError: NonExistingChannelNameErrorSchema,
    ProfileData: ProfileDataSchema,
    ProfileDataUpdate: ProfileDataUpdateSchema,
    Subscription: SubscriptionSchema,
    SubscriptionProperty: SubscriptionPropertySchema,
    SubscriptionPropertyValue: SubscriptionPropertyValueSchema,
    TopicsPolicy: TopicsPolicySchema,
    User: UserSchema,
    UserBase: UserBaseSchema,
    UserStatus: UserStatusSchema,
  })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: UsersModel.getUsersResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get users',
      description:
        'Retrieve details on users in the organization.\n\nBy default, returns all accessible users in the organization.\nThe `user_ids` query parameter can be used to limit the\nresults to a specific set of user IDs.\n\nOptionally includes values of [custom profile fields](/help/custom-profile-fields).\n\nYou can also [fetch details on a single user](/api/get-user).\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nThis endpoint did not support unauthenticated\naccess in organizations using the [public access\noption](/help/public-access-option) prior to Zulip 11.0\n(feature level 387).\n',
      operationId: 'get-users',
    },
  })
  .post('/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.createUserBody,
    response: { 200: UsersModel.createUserResponse200, 400: UsersModel.createUserResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Create a user',
      description:
        'Create a new user account via the API.\n\n!!! warn ""\n\n    **Note**: On Zulip Cloud, this feature is available only for\n    organizations on a [Zulip Cloud Standard](https://zulip.com/plans/)\n    or [Zulip Cloud Plus](https://zulip.com/plans/) plan. Administrators\n    can request the required `can_create_users` permission for a bot or\n    user by contacting [Zulip Cloud support][support] with an\n    explanation for why it is needed. Self-hosted installations can\n    toggle `can_create_users` on an account using the `manage.py\n    change_user_role` [management command][management-commands].\n\n**Changes**: Before Zulip 4.0 (feature level 36), this endpoint was\navailable to all organization administrators.\n\n[support]: /help/contact-support\n[management-commands]: https://zulip.readthedocs.io/en/latest/production/management-commands.html\n',
      operationId: 'create-user',
    },
  })
  .post('/users/:user_id_or_email/reactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.reactivateUserParams,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['users'],
      summary: 'Reactivate a user',
      description:
        "[Reactivates a\nuser](https://zulip.com/help/deactivate-or-reactivate-a-user)\ngiven their user ID.\n\nIf the user is a bot whose owner is deactivated, the acting user\nbecomes the bot's owner, and the bot's API key is regenerated.\n\n**Changes**: Starting with Zulip 13.0 (feature level 516),\nthe bot's API key is regenerated when reactivating a bot changes\nits owner. This change was also backported to the Zulip 12.x\nseries, at feature level 501.\n",
      operationId: 'reactivate-user',
    },
  })
  .get('/users/:user_id_or_email/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserStatusParams,
    response: {
      200: UsersModel.getUserStatusResponse200,
      400: UsersModel.getUserStatusResponse400,
    },
    detail: {
      tags: ['users'],
      summary: "Get a user's status",
      description:
        'Get the [status](/help/status-and-availability) currently set by a\nuser in the organization.\n\n**Changes**: New in Zulip 9.0 (feature level 262). Previously,\nuser statuses could only be fetched via the [`POST\n/register`](/api/register-queue) endpoint.\n',
      operationId: 'get-user-status',
    },
  })
  .post('/users/:user_id_or_email/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateStatusForUserParams,
    body: UsersModel.updateStatusForUserBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.updateStatusForUserResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Update user status',
      description:
        'Administrator endpoint for changing the [status](/help/status-and-availability) of\nanother user.\n\n**Changes**: Prior to Zulip 12.0 (feature level 473), only\nbots could not access this API endpoint, regardless of the\nrole of the bot.\n\nNew in Zulip 11.0 (feature level 407).\n',
      operationId: 'update-status-for-user',
    },
  })
  .get('/users/:user_id_or_email/presence', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserPresenceParams,
    response: { 200: UsersModel.getUserPresenceResponse200 },
    detail: {
      tags: ['users'],
      summary: "Get a user's presence",
      description:
        "Get the presence status for a specific user.\n\nThis endpoint is most useful for embedding data about a user's\npresence status in other sites (e.g. an employee directory). Full\nZulip clients like mobile/desktop apps will want to use the [main\npresence endpoint](/api/get-presence), which returns data for all\nactive users in the organization, instead.\n",
      operationId: 'get-user-presence',
    },
  })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getOwnUserResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get own user',
      description:
        'Get basic data about the user/bot that requests this endpoint.\n\n**Changes**: Removed `is_billing_admin` field in Zulip 10.0 (feature level 363), as it was\nreplaced by the `can_manage_billing_group` realm setting.\n',
      operationId: 'get-own-user',
    },
  })
  .delete('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'JsonSuccess', 400: UsersModel.deactivateOwnUserResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Deactivate own user',
      description:
        "Deactivates the current user's account. See also the administrative endpoint for\n[deactivating another user](/api/deactivate-user).\n\nThis endpoint is primarily useful to Zulip clients providing a user settings UI.\n",
      operationId: 'deactivate-own-user',
    },
  })
  .post('/users/me/api_key/regenerate', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.regenerateApiKeyResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Regenerate your API key',
      description:
        "!!! warn \"\"\n\n     **Note**: Users should treat their Zulip API key as\n     [carefully as they would their password](/help/protect-your-account).\n\nGenerate a new API key for the user making the request.\n\nChanging a user's API key will immediately log them out of Zulip\non devices registered for [mobile push notifications][mobile-push].\n\n**Changes**: Before Zulip 12.0 (feature level 492),\nregenerating a user's API key didn't remove all of the user's\n[E2EE push device registrations](/api/register-push-device),\nso E2EE push notifications could still be sent.\n\n[mobile-push]: https://zulip.readthedocs.io/en/latest/production/mobile-push-notifications.html\n",
      operationId: 'regenerate-api-key',
    },
  })
  .get('/users/me/alert_words', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.getAlertWordsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get all alert words',
      description:
        "Get all of the user's configured [alert words][alert-words].\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
      operationId: 'get-alert-words',
    },
  })
  .post('/users/me/alert_words', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.addAlertWordsBody,
    response: {
      200: UsersModel.addAlertWordsResponse200,
      400: UsersModel.addAlertWordsResponse400,
    },
    detail: {
      tags: ['users'],
      summary: 'Add alert words',
      description:
        "Add words (or phrases) to the user's set of configured [alert words][alert-words].\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
      operationId: 'add-alert-words',
    },
  })
  .delete('/users/me/alert_words', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.removeAlertWordsBody,
    response: { 200: UsersModel.removeAlertWordsResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Remove alert words',
      description:
        "Remove words (or phrases) from the user's set of configured [alert words][alert-words].\n\nAlert words are case insensitive.\n\n[alert-words]: /help/dm-mention-alert-notifications#alert-words\n",
      operationId: 'remove-alert-words',
    },
  })
  .post('/users/me/presence', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.updatePresenceBody,
    response: { 200: UsersModel.updatePresenceResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Update your presence',
      description:
        'Update the current user\'s [presence][availability] and fetch presence data\nof other users in the organization.\n\nThis endpoint is meant to be used by clients for both:\n\n- Reporting the current user\'s presence status (`"active"` or `"idle"`)\n  to the server.\n\n- Obtaining the presence data of all other users in the organization via\n  regular polling.\n\nAccurate user presence is one of the most expensive parts of any\nchat application (in terms of bandwidth and other resources). Therefore,\nit is important that clients implementing Zulip\'s user presence system\nuse the modern [`last_update_id`](#parameter-last_update_id) protocol to\nminimize fetching duplicate user presence data.\n\nClient apps implementing presence are recommended to also consume [`presence`\nevents](/api/get-events#presence)), in order to learn about newly online users\nimmediately.\n\nThe Zulip server is responsible for implementing [invisible mode][invisible],\nwhich disables sharing a user\'s presence data. Nonetheless, clients\nshould check the `presence_enabled` field in user objects in order to\ndisplay the current user as online or offline based on whether they are\nsharing their presence information.\n\n**Changes**: As of Zulip 8.0 (feature level 228), if the\n`CAN_ACCESS_ALL_USERS_GROUP_LIMITS_PRESENCE` server-level setting is\n`true`, then user presence data in the response is [limited to users\nthe current user can see/access][limit-visibility].\n\n[limit-visibility]: /help/guest-users#configure-whether-guests-can-see-all-other-users\n[invisible]: /help/status-and-availability#invisible-mode\n[availability]: /help/status-and-availability#availability\n',
      operationId: 'update-presence',
    },
  })
  .delete('/users/me/profile_data', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.removeProfileDataBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.removeProfileDataResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Remove your profile data',
      description:
        "Remove the current user's [profile data](/help/edit-your-profile) for\none or more of the [custom profile fields](/help/custom-profile-fields)\nconfigured in the organization.\n",
      operationId: 'remove-profile-data',
    },
  })
  .patch('/users/me/profile_data', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.updateProfileDataBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.updateProfileDataResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Update your profile data',
      description:
        "Update the current user's [profile data](/help/edit-your-profile) for\none or more of the [custom profile fields](/help/custom-profile-fields)\nconfigured in the organization.\n",
      operationId: 'update-profile-data',
    },
  })
  .post('/users/me/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.updateStatusBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.updateStatusResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Update your status',
      description:
        "Change your [status](/help/status-and-availability).\n\nA request to this endpoint will only change the parameters passed.\nFor example, passing just `status_text` requests a change in the status\ntext, but will leave the status emoji unchanged.\n\nClients that wish to set the user's status to a specific value should\npass all supported parameters.\n\n**Changes**: In Zulip 5.0 (feature level 86), added support for\n`emoji_name`, `emoji_code`, and `reaction_type` parameters.\n",
      operationId: 'update-status',
    },
  })
  .get('/users/me/:stream_id/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getStreamTopicsParams,
    query: UsersModel.getStreamTopicsQuery,
    response: {
      200: UsersModel.getStreamTopicsResponse200,
      400: UsersModel.getStreamTopicsResponse400,
    },
    detail: {
      tags: ['channels'],
      summary: 'Get topics in a channel',
      description:
        "Get all topics the user has access to in a specific channel.\n\nNote that for [private channels with\nprotected history](/help/channel-permissions#private-channels),\nthe user will only have access to topics of messages sent after they\n[subscribed to](/api/subscribe) the channel. Similarly, a user's\n[bot](/help/bots-overview#bot-type) will only have access to messages\nsent after the bot was subscribed to the channel, instead of when the\nuser subscribed.\n\n**Changes**: Before Zulip 12.0 (feature level 480), this\nendpoint was not supported for archived channels.\n",
      operationId: 'get-stream-topics',
    },
  })
  .get('/users/me/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getSubscriptionsQuery,
    response: { 200: UsersModel.getSubscriptionsResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Get subscribed channels',
      description: 'Get all channels that the user is subscribed to.\n',
      operationId: 'get-subscriptions',
    },
  })
  .post('/users/me/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.subscribeBody,
    response: { 200: UsersModel.subscribeResponse200, 400: UsersModel.subscribeResponse400 },
    detail: {
      tags: ['channels'],
      summary: 'Subscribe to a channel',
      description:
        'Subscribe one or more users to one or more channels.\n\nIf any of the specified channels do not exist, they are automatically\ncreated. The initial [channel settings](/api/update-stream) will be determined\nby the optional parameters, like `invite_only`, detailed below.\n\nNote that the ability to subscribe oneself and/or other users\nto a specified channel depends on the [channel\'s permissions\nsettings](/help/channel-permissions).\n\n**Changes**: Before Zulip 10.0 (feature level 362),\nsubscriptions in archived channels could not be modified.\n\nBefore Zulip 10.0 (feature level 357), the\n`can_subscribe_group` permission, which allows members of the\ngroup to subscribe themselves to the channel, did not exist.\n\nBefore Zulip 10.0 (feature level 349), a user cannot subscribe\nother users to a private channel without being subscribed\nto that channel themselves. Now, If a user is part of\n`can_add_subscribers_group`, they can subscribe themselves or other\nusers to a private channel without being subscribed to that channel.\n\nRemoved `stream_post_policy` and `is_announcement_only`\nparameters in Zulip 10.0 (feature level 333), as permission to post\nin the channel is now controlled by `can_send_message_group`.\n\nBefore Zulip 8.0 (feature level 208), if a user specified by the\n[`principals`][principals-param] parameter was a deactivated user,\nor did not exist, then an HTTP status code of 403 was returned with\n`code: "UNAUTHORIZED_PRINCIPAL"` in the error response. As of this\nfeature level, an HTTP status code of 400 is returned with\n`code: "BAD_REQUEST"` in the error response for these cases.\n\n[principals-param]: /api/subscribe#parameter-principals\n',
      operationId: 'subscribe',
    },
  })
  .delete('/users/me/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.unsubscribeBody,
    response: { 200: UsersModel.unsubscribeResponse200, 400: UsersModel.unsubscribeResponse400 },
    detail: {
      tags: ['channels'],
      summary: 'Unsubscribe from a channel',
      description:
        'Unsubscribe yourself or other users from one or more channels.\n\nIn addition to managing the current user\'s subscriptions, this\nendpoint can be used to remove other users from channels. This\nis possible in 3 situations:\n\n- Organization administrators can remove any user from any\n  channel.\n- Users can remove a bot that they own from any channel that\n  the user [can access](/help/channel-permissions).\n- Users can unsubscribe any user from a channel if they [have\n  access](/help/channel-permissions) to the channel and are a\n  member of the [user group](/api/get-user-groups) specified\n  by the [`can_remove_subscribers_group`][can-remove-parameter]\n  for the channel.\n\nWhen other users are removed from a channel, they may receive\na direct message notifying them that they were unsubscribed by\nthe current user; see\n[`send_messages_to_removed_subscribers`][send-notifications-param]\nbelow.\n\n**Changes**: Prior to Zulip 13.0 (feature level 515), the\nserver never sent direct messages to users who were unsubscribed\nfrom one or more channels by the current user.\n\nBefore Zulip 10.0 (feature level 362), subscriptions in archived\nchannels could not be modified.\n\nBefore Zulip 8.0 (feature level 208), if a user specified by\nthe [`principals`][principals-param] parameter was a\ndeactivated user, or did not exist, then an HTTP status code\nof 403 was returned with `code: "UNAUTHORIZED_PRINCIPAL"` in\nthe error response. As of this feature level, an HTTP status\ncode of 400 is returned with `code: "BAD_REQUEST"` in the\nerror response for these cases.\n\nBefore Zulip 8.0 (feature level 197),\nthe `can_remove_subscribers_group` setting\nwas named `can_remove_subscribers_group_id`.\n\nBefore Zulip 7.0 (feature level 161), the\n`can_remove_subscribers_group_id` for all channels was always\nthe system group for organization administrators.\n\nBefore Zulip 6.0 (feature level 145), users had no special\nprivileges for managing bots that they own.\n\n[principals-param]: /api/unsubscribe#parameter-principals\n[can-remove-parameter]: /api/subscribe#parameter-can_remove_subscribers_group\n[send-notifications-param]: /api/unsubscribe#parameter-send_messages_to_removed_subscribers\n',
      operationId: 'unsubscribe',
    },
  })
  .patch('/users/me/subscriptions/muted_topics', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.muteTopicBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['channels'],
      summary: 'Topic muting',
      description:
        '[Mute or unmute a topic](/help/mute-a-topic) within a channel that\nthe current user is subscribed to.\n\n**Changes**: Deprecated in Zulip 7.0 (feature level 170). Clients connecting\nto newer servers should use the [POST /user_topics](/api/update-user-topic)\nendpoint, as this endpoint may be removed in a future release.\n\nBefore Zulip 7.0 (feature level 169), this endpoint\nreturned an error if asked to mute a topic that was already muted\nor asked to unmute a topic that had not previously been muted.\n',
      operationId: 'mute-topic',
    },
  })
  .post('/users/me/muted_users/:muted_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.muteUserParams,
    response: { 200: 'JsonSuccess', 400: UsersModel.muteUserResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Mute a user',
      description:
        '[Mute a user](/help/mute-a-user) from the perspective of the requesting\nuser. Messages sent by muted users will be automatically marked as read\nand hidden for the user who muted them.\n\nMuted users should be implemented by clients as follows:\n\n- The server will immediately mark all messages sent by the muted\n  user as read. This will automatically clear any existing mobile\n  push notifications related to the muted user.\n- The server will mark any new messages sent by the muted user as read\n  for the requesting user\'s account, which prevents all email and mobile\n  push notifications.\n- Clients should exclude muted users from presence lists or other UI\n  for viewing or composing one-on-one direct messages. One-on-one direct\n  messages sent by muted users should be hidden everywhere in the Zulip UI.\n- Channel messages and group direct messages sent by the muted\n  user should avoid displaying the content and name/avatar,\n  but should display that N messages by a muted user were\n  hidden (so that it is possible to interpret the messages by\n  other users who are talking with the muted user).\n- Group direct message conversations including the muted user\n  should display muted users as "Muted user", rather than\n  showing their name, in lists of such conversations, along with using\n  a blank grey avatar where avatars are displayed.\n- Administrative/settings UI elements for showing "All users that exist\n  on this channel or realm", e.g. for organization\n  administration or showing channel subscribers, should display\n  the user\'s name as normal.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n',
      operationId: 'mute-user',
    },
  })
  .delete('/users/me/muted_users/:muted_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.unmuteUserParams,
    response: { 200: 'JsonSuccess', 400: UsersModel.unmuteUserResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Unmute a user',
      description:
        '[Unmute a user](/help/mute-a-user#see-your-list-of-muted-users)\nfrom the perspective of the requesting user.\n\n**Changes**: New in Zulip 4.0 (feature level 48).\n',
      operationId: 'unmute-user',
    },
  })
  .post('/users/me/apns_device_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.addApnsTokenBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.addApnsTokenResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Add an APNs device token',
      description:
        'This endpoint adds an APNs device token to register for iOS push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406). Clients connecting\nto newer servers and with E2EE push notifications support should use the\n[Register E2EE push device](/api/register-push-device) endpoint, as this\nendpoint will be removed in a future release.\n',
      operationId: 'add-apns-token',
    },
  })
  .delete('/users/me/apns_device_token', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.removeApnsTokenBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.removeApnsTokenResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Remove an APNs device token',
      description:
        'This endpoint removes an APNs device token for iOS push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406) and will be\nremoved in a future release. Clients connecting to newer servers and\nwith E2EE push notifications support should delete the account record\nin their local accounts table that corresponds to the `push_account_id`\nsupplied when registering via the [Register E2EE push device](/api/register-push-device)\nendpoint, to stop displaying notifications for that registration.\n',
      operationId: 'remove-apns-token',
    },
  })
  .post('/users/me/android_gcm_reg_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.addFcmTokenBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.addFcmTokenResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Add an FCM registration token',
      description:
        'This endpoint adds an FCM registration token for push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406). Clients connecting\nto newer servers and with E2EE push notifications support should use the\n[Register E2EE push device](/api/register-push-device) endpoint, as this\nendpoint will be removed in a future release.\n',
      operationId: 'add-fcm-token',
    },
  })
  .delete('/users/me/android_gcm_reg_id', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.removeFcmTokenBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.removeFcmTokenResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Remove an FCM registration token',
      description:
        'This endpoint removes an FCM registration token for push notifications.\n\n**Changes**: Deprecated in Zulip 11.0 (feature level 406) and will be\nremoved in a future release. Clients connecting to newer servers and\nwith E2EE push notifications support should delete the account record\nin their local accounts table that corresponds to the `push_account_id`\nsupplied when registering via the [Register E2EE push device](/api/register-push-device)\nendpoint, to stop displaying notifications for that registration.\n',
      operationId: 'remove-fcm-token',
    },
  })
  .get('/users/:user_id_or_email/subscriptions/:stream_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getSubscriptionStatusParams,
    response: { 200: UsersModel.getSubscriptionStatusResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Get subscription status',
      description:
        'Check whether a user is subscribed to a channel.\n\n**Changes**: Prior to Zulip 12.0 (feature level 458), this endpoint\ndid not support querying subscriptions of bot users.\n\nNew in Zulip 3.0 (feature level 12).\n',
      operationId: 'get-subscription-status',
    },
  })
  .get('/users/:user_id_or_email/channels', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserChannelsParams,
    response: { 200: UsersModel.getUserChannelsResponse200 },
    detail: {
      tags: ['channels'],
      summary: "Get a user's subscribed channels",
      description:
        'Gets the list of channels that the target user is subscribed to.\n\nThe [channel security model](/help/channel-permissions) means only those\nsubscribed channels to which the acting user has metadata access are\nreturned.\n\nFor organization administrators, this is guaranteed to be all channels\nthe target user is subscribed to, since organization administrators\nimplicitly have metadata access to all channels.\n\n**Changes**: Prior to Zulip 12.0 (feature level 458), target users that\nwere bots resulted in a permissions error.\n\nNew in Zulip 12.0 (feature level 440).\n',
      operationId: 'get-user-channels',
    },
  })
  .post('/users/me/avatar', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.uploadAvatarBody,
    response: { 200: UsersModel.uploadAvatarResponse200, 400: UsersModel.uploadAvatarResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Upload your profile picture',
      description:
        'Upload a new [profile picture](/help/change-your-profile-picture)\nfor the current user.\n\nThe maximum allowed file size is available in the `max_avatar_file_size_mib`\nfield in the [`POST /register`](/api/register-queue) response.\n\nIn organizations that\n[restrict profile picture changes](/help/restrict-profile-picture-changes),\nonly administrators can use this endpoint.\n',
      operationId: 'upload-avatar',
    },
  })
  .delete('/users/me/avatar', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersModel.deleteAvatarResponse200, 400: UsersModel.deleteAvatarResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Delete your profile picture',
      description:
        "Delete the current user's uploaded [profile picture](/help/change-your-profile-picture),\nreverting to the organization's\n[default style for profile pictures](/help/configure-default-profile-pictures).\n\nThis endpoint is idempotent: if the current user has not uploaded a\ncustom profile picture, the request succeeds without making any\nchanges.\n\nIn organizations that\n[restrict profile picture changes](/help/restrict-profile-picture-changes),\nonly administrators can use this endpoint.\n\n**Changes**: Prior to Zulip 12.0 (feature level 443), this endpoint\nwas not idempotent; calling it when the current user had not\nuploaded a custom profile picture would still increment their\navatar version and send a redundant user update event to\nclients.\n",
      operationId: 'delete-avatar',
    },
  })
  .post('/users/me/subscriptions/properties', ({ body }) => { throw new Error('Not implemented') }, {
    body: UsersModel.updateSubscriptionSettingsBody,
    response: { 200: UsersModel.updateSubscriptionSettingsResponse200 },
    detail: {
      tags: ['channels'],
      summary: 'Bulk update subscription settings',
      description:
        "Update the current user's personal settings for channels they are\nsubscribed to. These settings include [color](/help/change-the-color-of-a-channel),\n[muting](/help/mute-a-channel), [pinning](/help/pin-a-channel)\nand [per-channel notification settings](/help/channel-notifications).\n\nThere is a single channel alternative to this bulk endpoint:\n[`POST /users/me/subscriptions/{stream_id}`](/api/update-subscription-property).\n\n**Changes**: Prior to Zulip 5.0 (feature level 111), the response object\nincluded the `subscription_data` in the request. The endpoint now returns\nthe more ergonomic [`ignored_parameters_unsupported`][ignored-parameters]\narray instead.\n\n[ignored-parameters]: /api/rest-error-handling#ignored-parameters\n",
      operationId: 'update-subscription-settings',
    },
  })
  .patch('/users/me/subscriptions/:stream_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateSubscriptionPropertyParams,
    body: UsersModel.updateSubscriptionPropertyBody,
    response: { 200: 'JsonSuccess' },
    detail: {
      tags: ['channels'],
      summary: 'Update a subscription setting',
      description:
        "Update the current user's personal settings for a specific channel they\nare subscribed to. These settings include [color](/help/change-the-color-of-a-channel),\n[muting](/help/mute-a-channel), [pinning](/help/pin-a-channel)\nand [per-channel notification settings](/help/channel-notifications).\n\nThis is a single channel alternative to the bulk endpoint:\n[`POST /users/me/subscriptions/properties`](/api/update-subscription-settings).\n",
      operationId: 'update-subscription-property',
    },
  })
  .get('/users/:user_id_or_email', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserByEmailParams,
    query: UsersModel.getUserByEmailQuery,
    response: { 200: UsersModel.getUserByEmailResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get a user by email',
      description:
        "Fetch details for a single user in the organization given a Zulip\nAPI email address.\n\nYou can also fetch details on [all users in the organization](/api/get-users)\nor [by user ID](/api/get-user).\n\nFetching by user ID is generally recommended when possible,\nas a user might [change their email address](/help/change-your-email-address)\nor change their [email address visibility](/help/configure-email-visibility),\neither of which could change the client's ability to look them up by that\nemail address.\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nStarting with Zulip 10.0 (feature level 302), the real email\naddress can be used in the `email` parameter and will fetch the target user's\ndata if and only if the target's email visibility setting permits the requester\nto see the email address.\nThe dummy email addresses of the form `user{id}@{realm.host}` still work, and\nwill now work for **all** users, via identifying them by the embedded user ID.\n\nNew in Zulip Server 4.0 (feature level 39).\n",
      operationId: 'get-user-by-email',
    },
  })
  .patch('/users/:user_id_or_email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserByEmailParams,
    body: UsersModel.updateUserByEmailBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.updateUserByEmailResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Update a user by email',
      description:
        "Administrative endpoint to update the details of another user in the organization by their email address.\nWorks the same way as [`PATCH /users/{user_id}`](/api/update-user) but fetching the target user by their\nreal email address.\n\nThe requester needs to have permission to view the target user's real email address, subject to the\nuser's email address visibility setting. Otherwise, the dummy address of the format\n`user{id}@{realm.host}` needs be used. This follows the same rules as `GET /users/{email}`.\n\n**Changes**: New in Zulip 10.0 (feature level 313).\n",
      operationId: 'update-user-by-email',
    },
  })
  .get('/users/:user_id_or_email', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUserParams,
    query: UsersModel.getUserQuery,
    response: { 200: UsersModel.getUserResponse200 },
    detail: {
      tags: ['users'],
      summary: 'Get a user',
      description:
        "Fetch details for a single user in the organization.\n\nYou can also fetch details on [all users in the organization](/api/get-users)\nor [by a user's Zulip API email](/api/get-user-by-email).\n\n**Changes**: In Zulip 12.0 (feature level 437), fixed a bug\ndating to feature level 232, which caused guest users to\nreceive fake backwards-compatibility users in the format\nintended for clients using `POST /register` without the\n`user_list_incomplete` client capability.\n\nNew in Zulip 3.0 (feature level 1).\n",
      operationId: 'get-user',
    },
  })
  .delete('/users/:user_id_or_email', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.deactivateUserParams,
    query: UsersModel.deactivateUserQuery,
    body: UsersModel.deactivateUserBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.deactivateUserResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Deactivate a user',
      description:
        "[Deactivates a\nuser](https://zulip.com/help/deactivate-or-reactivate-a-user)\ngiven their user ID.\n\nNote that any bots controlled by the user will be deactivated\nbefore the user; clients that don't want this behavior are\nexpected to prompt the user to adjust the bot's owners before\nmaking this API request.\n",
      operationId: 'deactivate-user',
    },
  })
  .patch('/users/:user_id_or_email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UsersModel.updateUserParams,
    body: UsersModel.updateUserBody,
    response: { 200: 'JsonSuccess', 400: UsersModel.updateUserResponse400 },
    detail: {
      tags: ['users'],
      summary: 'Update a user',
      description:
        "Administrative endpoint to update the details of another user in the organization.\n\nSupports everything an administrator can do to edit details of another\nuser's account, including editing full name,\n[role](/help/user-roles), and [custom profile\nfields](/help/custom-profile-fields).\n",
      operationId: 'update-user',
    },
  })
