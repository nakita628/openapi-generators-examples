import { Elysia, t } from 'elysia'
import {
  BandcampTypeSchema,
  BotInformationSchema,
  BulkMessageResponseSchema,
  ChannelSchema,
  CreateVoiceUserResponseSchema,
  CreateWebhookBodySchema,
  DataCreateGroupSchema,
  DataCreateInviteSchema,
  DataDefaultChannelPermissionsSchema,
  DataEditChannelSchema,
  DataEditMessageSchema,
  DataJoinCallSchema,
  DataMessageSearchSchema,
  DataMessageSendSchema,
  DataSetRolePermissionsSchema,
  EmbedSchema,
  ErrorSchema,
  FieldsChannelSchema,
  FileSchema,
  ISO8601TimestampSchema,
  ImageSchema,
  ImageSizeSchema,
  InteractionsSchema,
  InviteSchema,
  LightspeedTypeSchema,
  MasqueradeSchema,
  MemberSchema,
  MemberCompositeKeySchema,
  MessageSchema,
  MessageSortSchema,
  MessageWebhookSchema,
  MetadataSchema,
  OptionsBulkDeleteSchema,
  OverrideSchema,
  OverrideFieldSchema,
  PresenceSchema,
  RelationshipSchema,
  RelationshipStatusSchema,
  ReplyIntentSchema,
  SendableEmbedSchema,
  SpecialSchema,
  SystemMessageSchema,
  TwitchTypeSchema,
  UserSchema,
  UserStatusSchema,
  VideoSchema,
  VoiceInformationSchema,
  WebhookSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    BandcampType: BandcampTypeSchema,
    BotInformation: BotInformationSchema,
    BulkMessageResponse: BulkMessageResponseSchema,
    Channel: ChannelSchema,
    CreateVoiceUserResponse: CreateVoiceUserResponseSchema,
    CreateWebhookBody: CreateWebhookBodySchema,
    DataCreateGroup: DataCreateGroupSchema,
    DataCreateInvite: DataCreateInviteSchema,
    DataDefaultChannelPermissions: DataDefaultChannelPermissionsSchema,
    DataEditChannel: DataEditChannelSchema,
    DataEditMessage: DataEditMessageSchema,
    DataJoinCall: DataJoinCallSchema,
    DataMessageSearch: DataMessageSearchSchema,
    DataMessageSend: DataMessageSendSchema,
    DataSetRolePermissions: DataSetRolePermissionsSchema,
    Embed: EmbedSchema,
    Error: ErrorSchema,
    FieldsChannel: FieldsChannelSchema,
    File: FileSchema,
    ISO8601Timestamp: ISO8601TimestampSchema,
    Image: ImageSchema,
    ImageSize: ImageSizeSchema,
    Interactions: InteractionsSchema,
    Invite: InviteSchema,
    LightspeedType: LightspeedTypeSchema,
    Masquerade: MasqueradeSchema,
    Member: MemberSchema,
    MemberCompositeKey: MemberCompositeKeySchema,
    Message: MessageSchema,
    MessageSort: MessageSortSchema,
    MessageWebhook: MessageWebhookSchema,
    Metadata: MetadataSchema,
    OptionsBulkDelete: OptionsBulkDeleteSchema,
    Override: OverrideSchema,
    OverrideField: OverrideFieldSchema,
    Presence: PresenceSchema,
    Relationship: RelationshipSchema,
    RelationshipStatus: RelationshipStatusSchema,
    ReplyIntent: ReplyIntentSchema,
    SendableEmbed: SendableEmbedSchema,
    Special: SpecialSchema,
    SystemMessage: SystemMessageSchema,
    TwitchType: TwitchTypeSchema,
    User: UserSchema,
    UserStatus: UserStatusSchema,
    Video: VideoSchema,
    VoiceInformation: VoiceInformationSchema,
    Webhook: WebhookSchema,
  })
  .put('/channels/:channel_id/ack/:message', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.channel_ack_ackParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Acknowledge Message',
      description:
        "Lets the server and all other clients know that we've seen this message id in this channel.",
      operationId: 'channel_ack_ack',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/channels/:channel_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.channel_fetch_fetchParams,
    response: { 200: 'Channel', default: 'Error' },
    detail: {
      tags: ['Channel Information'],
      summary: 'Fetch Channel',
      description: 'Fetch channel by its id.',
      operationId: 'channel_fetch_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/channels/:channel_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.channel_delete_deleteParams,
    query: ChannelsModel.channel_delete_deleteQuery,
    headers: ChannelsModel.channel_delete_deleteHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Channel Information'],
      summary: 'Close Channel',
      description: 'Deletes a server channel, leaves a group or closes a group.',
      operationId: 'channel_delete_delete',
      security: [{ 'Session Token': [] }],
    },
  })
  .patch('/channels/:channel_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.channel_edit_editParams,
    headers: ChannelsModel.channel_edit_editHeaders,
    body: 'DataEditChannel',
    response: { 200: 'Channel', default: 'Error' },
    detail: {
      tags: ['Channel Information'],
      summary: 'Edit Channel',
      description: 'Edit a channel object by its id.',
      operationId: 'channel_edit_edit',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/channels/:channel_id/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.members_fetch_fetch_membersParams,
    response: { 200: ChannelsModel.members_fetch_fetch_membersResponse200, default: 'Error' },
    detail: {
      tags: ['Groups'],
      summary: 'Fetch Group Members',
      description:
        'Retrieves all users who are part of this group.\n\nThis may not return full user information if users are not friends but have mutual connections.',
      operationId: 'members_fetch_fetch_members',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/channels/:channel_id/invites', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.invite_create_create_inviteParams,
    headers: ChannelsModel.invite_create_create_inviteHeaders,
    body: 'DataCreateInvite',
    response: { 200: 'Invite', default: 'Error' },
    detail: {
      tags: ['Channel Invites'],
      summary: 'Create Invite',
      description: 'Creates an invite to this channel.\n\nChannel must be a `TextChannel`.',
      operationId: 'invite_create_create_invite',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/channels/:channel_id/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_query_queryParams,
    query: ChannelsModel.message_query_queryQuery,
    response: { 200: 'BulkMessageResponse', default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Fetch Messages',
      description: 'Fetch multiple messages.',
      operationId: 'message_query_query',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/channels/:channel_id/messages', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_send_message_sendParams,
    headers: ChannelsModel.message_send_message_sendHeaders,
    body: 'DataMessageSend',
    response: { 200: 'Message', default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Send Message',
      description: 'Sends a message to the given channel.',
      operationId: 'message_send_message_send',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/channels/:channel_id/search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_search_searchParams,
    body: 'DataMessageSearch',
    response: { 200: 'BulkMessageResponse', default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Search for Messages',
      description: 'This route searches for messages within the given parameters.',
      operationId: 'message_search_search',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/channels/:channel_id/messages/:msg/pin', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_pin_message_pinParams,
    headers: ChannelsModel.message_pin_message_pinHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Pins a message',
      description: 'Pins a message by its id.',
      operationId: 'message_pin_message_pin',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/channels/:channel_id/messages/:msg/pin', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_unpin_message_unpinParams,
    headers: ChannelsModel.message_unpin_message_unpinHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Unpins a message',
      description: 'Unpins a message by its id.',
      operationId: 'message_unpin_message_unpin',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/channels/:channel_id/messages/:msg', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_fetch_fetchParams,
    response: { 200: 'Message', default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Fetch Message',
      description: 'Retrieves a message by its id.',
      operationId: 'message_fetch_fetch',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/channels/:channel_id/messages/:msg', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_delete_deleteParams,
    headers: ChannelsModel.message_delete_deleteHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Delete Message',
      description: "Delete a message you've sent or one you have permission to delete.",
      operationId: 'message_delete_delete',
      security: [{ 'Session Token': [] }],
    },
  })
  .patch('/channels/:channel_id/messages/:msg', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_edit_editParams,
    body: 'DataEditMessage',
    response: { 200: 'Message', default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Edit Message',
      description: "Edits a message that you've previously sent.",
      operationId: 'message_edit_edit',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/channels/:channel_id/messages/bulk', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_bulk_delete_bulk_delete_messagesParams,
    headers: ChannelsModel.message_bulk_delete_bulk_delete_messagesHeaders,
    body: 'OptionsBulkDelete',
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Messaging'],
      summary: 'Bulk Delete Messages',
      description:
        "Delete multiple messages you've sent or one you have permission to delete.\n\nThis will always require `ManageMessages` permission regardless of whether you own the message or not.\n\nMessages must have been sent within the past 1 week.",
      operationId: 'message_bulk_delete_bulk_delete_messages',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/channels/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DataCreateGroup',
    response: { 200: 'Channel', default: 'Error' },
    detail: {
      tags: ['Groups'],
      summary: 'Create Group',
      description: 'Create a new group channel.',
      operationId: 'group_create_create_group',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/channels/:channel_id/recipients/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.group_add_member_add_memberParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Groups'],
      summary: 'Add Member to Group',
      description: 'Adds another user to the group.',
      operationId: 'group_add_member_add_member',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/channels/:channel_id/recipients/:member_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.group_remove_member_remove_memberParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Groups'],
      summary: 'Remove Member from Group',
      description: 'Removes a user from the group.',
      operationId: 'group_remove_member_remove_member',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/channels/:channel_id/join_call', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.voice_join_callParams,
    body: 'DataJoinCall',
    response: { 200: 'CreateVoiceUserResponse', default: 'Error' },
    detail: {
      tags: ['Voice'],
      summary: 'Join Call',
      description: 'Asks the voice server for a token to join the call.',
      operationId: 'voice_join_call',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/channels/:channel_id/end_ring/:target_user', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.voice_stop_ring_stop_ringParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Voice'],
      summary: 'Stop Ring',
      description:
        'Stops ringing a specific user in a dm call. You must be in the call to use this endpoint, returns NotConnected otherwise. Only valid in DM/Group channels, will return NoEffect in servers. Returns NotFound if the user is not in the dm/group channel',
      operationId: 'voice_stop_ring_stop_ring',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/channels/:channel_id/permissions/:role_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.permissions_set_set_role_permissionsParams,
    headers: ChannelsModel.permissions_set_set_role_permissionsHeaders,
    body: 'DataSetRolePermissions',
    response: { 200: 'Channel', default: 'Error' },
    detail: {
      tags: ['Channel Permissions'],
      summary: 'Set Role Permission',
      description:
        'Sets permissions for the specified role in this channel.\n\nChannel must be a `TextChannel`.',
      operationId: 'permissions_set_set_role_permissions',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/channels/:channel_id/permissions/default', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.permissions_set_default_set_default_channel_permissionsParams,
    headers: ChannelsModel.permissions_set_default_set_default_channel_permissionsHeaders,
    body: 'DataDefaultChannelPermissions',
    response: { 200: 'Channel', default: 'Error' },
    detail: {
      tags: ['Channel Permissions'],
      summary: 'Set Default Permission',
      description:
        'Sets permissions for the default role in this channel.\n\nChannel must be a `Group` or `TextChannel`.',
      operationId: 'permissions_set_default_set_default_channel_permissions',
      security: [{ 'Session Token': [] }],
    },
  })
  .put('/channels/:channel_id/messages/:msg/reactions/:emoji', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_react_react_messageParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Interactions'],
      summary: 'Add Reaction to Message',
      description: 'React to a given message.',
      operationId: 'message_react_react_message',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/channels/:channel_id/messages/:msg/reactions/:emoji', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_unreact_unreact_messageParams,
    query: ChannelsModel.message_unreact_unreact_messageQuery,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Interactions'],
      summary: 'Remove Reaction(s) to Message',
      description:
        "Remove your own, someone else's or all of a given reaction.\n\nRequires `ManageMessages` if changing others' reactions.",
      operationId: 'message_unreact_unreact_message',
      security: [{ 'Session Token': [] }],
    },
  })
  .delete('/channels/:channel_id/messages/:msg/reactions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.message_clear_reactions_clear_reactionsParams,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Interactions'],
      summary: 'Remove All Reactions from Message',
      description:
        "Remove your own, someone else's or all of a given reaction.\n\nRequires `ManageMessages` permission.",
      operationId: 'message_clear_reactions_clear_reactions',
      security: [{ 'Session Token': [] }],
    },
  })
  .get('/channels/:channel_id/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.webhook_fetch_all_fetch_webhooksParams,
    response: { 200: ChannelsModel.webhook_fetch_all_fetch_webhooksResponse200, default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Gets all webhooks',
      description: 'Gets all webhooks inside the channel',
      operationId: 'webhook_fetch_all_fetch_webhooks',
      security: [{ 'Session Token': [] }],
    },
  })
  .post('/channels/:channel_id/webhooks', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ChannelsModel.webhook_create_create_webhookParams,
    headers: ChannelsModel.webhook_create_create_webhookHeaders,
    body: 'CreateWebhookBody',
    response: { 200: 'Webhook', default: 'Error' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Creates a webhook',
      description: 'Creates a webhook which 3rd party platforms can use to send messages',
      operationId: 'webhook_create_create_webhook',
      security: [{ 'Session Token': [] }],
    },
  })
