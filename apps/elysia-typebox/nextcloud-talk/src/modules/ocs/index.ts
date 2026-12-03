import { Elysia, t } from 'elysia'
import {
  ActorTypesSchema,
  BanSchema,
  BaseMessageSchema,
  BotSchema,
  BotFeaturesSchema,
  BotWithDetailsSchema,
  CallPeerSchema,
  CapabilitiesSchema,
  ChatMentionSuggestionSchema,
  ChatMessageSchema,
  ChatMessageMetaDataSchema,
  ChatMessageWithParentSchema,
  ChatReminderSchema,
  ChatReminderUpcomingSchema,
  ConversationPresetSchema,
  ConversationTagSchema,
  DashboardEventSchema,
  DashboardEventAttachmentSchema,
  DashboardEventCalendarSchema,
  DeletedChatMessageSchema,
  FederationInviteSchema,
  InvitationListSchema,
  LiveTranscriptionLanguageSchema,
  MatrixAccountSchema,
  MatrixDirectoryRoomSchema,
  MatrixDirectoryUserSchema,
  MatrixHomeserverSchema,
  MatrixIdentityProviderSchema,
  MatrixLinkHomeserverSchema,
  MatrixVerificationSchema,
  MatterbridgeSchema,
  MatterbridgeConfigFieldsSchema,
  MatterbridgeProcessStateSchema,
  MatterbridgeWithProcessStateSchema,
  OCSMetaSchema,
  ParticipantSchema,
  PollSchema,
  PollDraftSchema,
  PollVoteSchema,
  ReactionSchema,
  RichObjectParameterSchema,
  RoomSchema,
  RoomLastMessageSchema,
  RoomWithInvalidInvitationsSchema,
  ScheduledMessageSchema,
  SignalingFederationSettingsSchema,
  SignalingSessionSchema,
  SignalingSettingsSchema,
  ThreadSchema,
  ThreadAttendeeSchema,
  ThreadInfoSchema,
} from '../../components/schemas'
import { OcsModel } from './model'

export const ocs = new Elysia()
  .model({
    ActorTypes: ActorTypesSchema,
    Ban: BanSchema,
    BaseMessage: BaseMessageSchema,
    Bot: BotSchema,
    BotFeatures: BotFeaturesSchema,
    BotWithDetails: BotWithDetailsSchema,
    CallPeer: CallPeerSchema,
    Capabilities: CapabilitiesSchema,
    ChatMentionSuggestion: ChatMentionSuggestionSchema,
    ChatMessage: ChatMessageSchema,
    ChatMessageMetaData: ChatMessageMetaDataSchema,
    ChatMessageWithParent: ChatMessageWithParentSchema,
    ChatReminder: ChatReminderSchema,
    ChatReminderUpcoming: ChatReminderUpcomingSchema,
    ConversationPreset: ConversationPresetSchema,
    ConversationTag: ConversationTagSchema,
    DashboardEvent: DashboardEventSchema,
    DashboardEventAttachment: DashboardEventAttachmentSchema,
    DashboardEventCalendar: DashboardEventCalendarSchema,
    DeletedChatMessage: DeletedChatMessageSchema,
    FederationInvite: FederationInviteSchema,
    InvitationList: InvitationListSchema,
    LiveTranscriptionLanguage: LiveTranscriptionLanguageSchema,
    MatrixAccount: MatrixAccountSchema,
    MatrixDirectoryRoom: MatrixDirectoryRoomSchema,
    MatrixDirectoryUser: MatrixDirectoryUserSchema,
    MatrixHomeserver: MatrixHomeserverSchema,
    MatrixIdentityProvider: MatrixIdentityProviderSchema,
    MatrixLinkHomeserver: MatrixLinkHomeserverSchema,
    MatrixVerification: MatrixVerificationSchema,
    Matterbridge: MatterbridgeSchema,
    MatterbridgeConfigFields: MatterbridgeConfigFieldsSchema,
    MatterbridgeProcessState: MatterbridgeProcessStateSchema,
    MatterbridgeWithProcessState: MatterbridgeWithProcessStateSchema,
    OCSMeta: OCSMetaSchema,
    Participant: ParticipantSchema,
    Poll: PollSchema,
    PollDraft: PollDraftSchema,
    PollVote: PollVoteSchema,
    Reaction: ReactionSchema,
    RichObjectParameter: RichObjectParameterSchema,
    Room: RoomSchema,
    RoomLastMessage: RoomLastMessageSchema,
    RoomWithInvalidInvitations: RoomWithInvalidInvitationsSchema,
    ScheduledMessage: ScheduledMessageSchema,
    SignalingFederationSettings: SignalingFederationSettingsSchema,
    SignalingSession: SignalingSessionSchema,
    SignalingSettings: SignalingSettingsSchema,
    Thread: ThreadSchema,
    ThreadAttendee: ThreadAttendeeSchema,
    ThreadInfo: ThreadInfoSchema,
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarGetAvatarParams,
      query: OcsModel.avatarGetAvatarQuery,
      headers: OcsModel.avatarGetAvatarHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['avatar'],
        summary: 'Get the avatar of a room',
        operationId: 'avatar-get-avatar',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.avatarUploadAvatarParams,
    headers: OcsModel.avatarUploadAvatarHeaders,
    response: {
      200: OcsModel.avatarUploadAvatarResponse200,
      400: OcsModel.avatarUploadAvatarResponse400,
    },
    detail: {
      tags: ['avatar'],
      summary: 'Upload an avatar for a room',
      operationId: 'avatar-upload-avatar',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarDeleteAvatarParams,
      headers: OcsModel.avatarDeleteAvatarHeaders,
      response: { 200: OcsModel.avatarDeleteAvatarResponse200 },
      detail: {
        tags: ['avatar'],
        summary: 'Delete the avatar of a room',
        operationId: 'avatar-delete-avatar',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar/emoji',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarEmojiAvatarParams,
      headers: OcsModel.avatarEmojiAvatarHeaders,
      body: OcsModel.avatarEmojiAvatarBody,
      response: {
        200: OcsModel.avatarEmojiAvatarResponse200,
        400: OcsModel.avatarEmojiAvatarResponse400,
      },
      detail: {
        tags: ['avatar'],
        summary: 'Set an emoji as avatar',
        operationId: 'avatar-emoji-avatar',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/avatar/dark',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarGetAvatarDarkParams,
      headers: OcsModel.avatarGetAvatarDarkHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['avatar'],
        summary: 'Get the dark mode avatar of a room',
        operationId: 'avatar-get-avatar-dark',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/matrix-avatar/:size',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarGetMatrixUserAvatarParams,
      query: OcsModel.avatarGetMatrixUserAvatarQuery,
      headers: OcsModel.avatarGetMatrixUserAvatarHeaders,
      response: { 200: t.Void(), 401: OcsModel.avatarGetMatrixUserAvatarResponse401 },
      detail: {
        tags: ['avatar'],
        summary:
          'Get the avatar of a Matrix user in a Matrix conversation, loaded with the Matrix account of the current user',
        operationId: 'avatar-get-matrix-user-avatar',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.banListBansParams,
    headers: OcsModel.banListBansHeaders,
    response: { 200: OcsModel.banListBansResponse200 },
    detail: {
      tags: ['ban'],
      summary: 'List the bans of a conversation',
      description: 'Required capability: `ban-v1`',
      operationId: 'ban-list-bans',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.banBanActorParams,
    headers: OcsModel.banBanActorHeaders,
    body: OcsModel.banBanActorBody,
    response: { 200: OcsModel.banBanActorResponse200, 400: OcsModel.banBanActorResponse400 },
    detail: {
      tags: ['ban'],
      summary: 'Ban an actor or IP address',
      description: 'Required capability: `ban-v1`',
      operationId: 'ban-ban-actor',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/ban/:token/:banId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.banUnbanActorParams,
      headers: OcsModel.banUnbanActorHeaders,
      response: { 200: OcsModel.banUnbanActorResponse200 },
      detail: {
        tags: ['ban'],
        summary: 'Unban an actor or IP address',
        description: 'Required capability: `ban-v1`',
        operationId: 'ban-unban-actor',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.botListBotsParams,
    headers: OcsModel.botListBotsHeaders,
    response: { 200: OcsModel.botListBotsResponse200, 401: OcsModel.botListBotsResponse401 },
    detail: {
      tags: ['bot'],
      summary: 'List bots',
      operationId: 'bot-list-bots',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/:botId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.botEnableBotParams,
    headers: OcsModel.botEnableBotHeaders,
    response: {
      200: OcsModel.botEnableBotResponse200,
      201: OcsModel.botEnableBotResponse201,
      400: OcsModel.botEnableBotResponse400,
      401: OcsModel.botEnableBotResponse401,
    },
    detail: {
      tags: ['bot'],
      summary: 'Enables a bot',
      operationId: 'bot-enable-bot',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/:botId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.botDisableBotParams,
      headers: OcsModel.botDisableBotHeaders,
      response: {
        200: OcsModel.botDisableBotResponse200,
        400: OcsModel.botDisableBotResponse400,
        401: OcsModel.botDisableBotResponse401,
      },
      detail: {
        tags: ['bot'],
        summary: 'Disables a bot',
        operationId: 'bot-disable-bot',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomConfigureBreakoutRoomsParams,
      headers: OcsModel.breakoutRoomConfigureBreakoutRoomsHeaders,
      body: OcsModel.breakoutRoomConfigureBreakoutRoomsBody,
      response: {
        200: OcsModel.breakoutRoomConfigureBreakoutRoomsResponse200,
        400: OcsModel.breakoutRoomConfigureBreakoutRoomsResponse400,
        401: OcsModel.breakoutRoomConfigureBreakoutRoomsResponse401,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Configure the breakout rooms',
        operationId: 'breakout_room-configure-breakout-rooms',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomRemoveBreakoutRoomsParams,
      headers: OcsModel.breakoutRoomRemoveBreakoutRoomsHeaders,
      response: {
        200: OcsModel.breakoutRoomRemoveBreakoutRoomsResponse200,
        401: OcsModel.breakoutRoomRemoveBreakoutRoomsResponse401,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Remove the breakout rooms',
        operationId: 'breakout_room-remove-breakout-rooms',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/broadcast',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomBroadcastChatMessageParams,
      headers: OcsModel.breakoutRoomBroadcastChatMessageHeaders,
      body: OcsModel.breakoutRoomBroadcastChatMessageBody,
      response: {
        201: OcsModel.breakoutRoomBroadcastChatMessageResponse201,
        400: OcsModel.breakoutRoomBroadcastChatMessageResponse400,
        401: OcsModel.breakoutRoomBroadcastChatMessageResponse401,
        413: OcsModel.breakoutRoomBroadcastChatMessageResponse413,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Broadcast a chat message to all breakout rooms',
        operationId: 'breakout_room-broadcast-chat-message',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/attendees',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomApplyAttendeeMapParams,
      headers: OcsModel.breakoutRoomApplyAttendeeMapHeaders,
      body: OcsModel.breakoutRoomApplyAttendeeMapBody,
      response: {
        200: OcsModel.breakoutRoomApplyAttendeeMapResponse200,
        400: OcsModel.breakoutRoomApplyAttendeeMapResponse400,
        401: OcsModel.breakoutRoomApplyAttendeeMapResponse401,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Apply an attendee map to the breakout rooms',
        operationId: 'breakout_room-apply-attendee-map',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/request-assistance',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomRequestAssistanceParams,
      headers: OcsModel.breakoutRoomRequestAssistanceHeaders,
      response: {
        200: OcsModel.breakoutRoomRequestAssistanceResponse200,
        400: OcsModel.breakoutRoomRequestAssistanceResponse400,
        401: OcsModel.breakoutRoomRequestAssistanceResponse401,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Request assistance',
        operationId: 'breakout_room-request-assistance',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/request-assistance',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomResetRequestForAssistanceParams,
      headers: OcsModel.breakoutRoomResetRequestForAssistanceHeaders,
      response: {
        200: OcsModel.breakoutRoomResetRequestForAssistanceResponse200,
        400: OcsModel.breakoutRoomResetRequestForAssistanceResponse400,
        401: OcsModel.breakoutRoomResetRequestForAssistanceResponse401,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Reset the request for assistance',
        operationId: 'breakout_room-reset-request-for-assistance',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/rooms',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomStartBreakoutRoomsParams,
      headers: OcsModel.breakoutRoomStartBreakoutRoomsHeaders,
      response: {
        200: OcsModel.breakoutRoomStartBreakoutRoomsResponse200,
        400: OcsModel.breakoutRoomStartBreakoutRoomsResponse400,
        401: OcsModel.breakoutRoomStartBreakoutRoomsResponse401,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Start the breakout rooms',
        operationId: 'breakout_room-start-breakout-rooms',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/rooms',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomStopBreakoutRoomsParams,
      headers: OcsModel.breakoutRoomStopBreakoutRoomsHeaders,
      response: {
        200: OcsModel.breakoutRoomStopBreakoutRoomsResponse200,
        400: OcsModel.breakoutRoomStopBreakoutRoomsResponse400,
        401: OcsModel.breakoutRoomStopBreakoutRoomsResponse401,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Stop the breakout rooms',
        operationId: 'breakout_room-stop-breakout-rooms',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/breakout-rooms/:token/switch',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.breakoutRoomSwitchBreakoutRoomParams,
      headers: OcsModel.breakoutRoomSwitchBreakoutRoomHeaders,
      body: OcsModel.breakoutRoomSwitchBreakoutRoomBody,
      response: {
        200: OcsModel.breakoutRoomSwitchBreakoutRoomResponse200,
        400: OcsModel.breakoutRoomSwitchBreakoutRoomResponse400,
        401: OcsModel.breakoutRoomSwitchBreakoutRoomResponse401,
      },
      detail: {
        tags: ['breakout_room'],
        summary: 'Switch to another breakout room',
        operationId: 'breakout_room-switch-breakout-room',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/dashboard/events', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.calendarIntegrationGetDashboardEventsParams,
    headers: OcsModel.calendarIntegrationGetDashboardEventsHeaders,
    response: {
      200: OcsModel.calendarIntegrationGetDashboardEventsResponse200,
      401: OcsModel.calendarIntegrationGetDashboardEventsResponse401,
    },
    detail: {
      tags: ['calendar_integration'],
      summary:
        'Get up to 10 rooms that have events in the next 7 days sorted by their start timestamp ascending',
      description: 'Required capability: `dashboard-event-rooms`',
      operationId: 'calendar_integration-get-dashboard-events',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mutual-events',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.calendarIntegrationGetMutualEventsParams,
      headers: OcsModel.calendarIntegrationGetMutualEventsHeaders,
      response: {
        200: OcsModel.calendarIntegrationGetMutualEventsResponse200,
        401: OcsModel.calendarIntegrationGetMutualEventsResponse401,
        403: OcsModel.calendarIntegrationGetMutualEventsResponse403,
      },
      detail: {
        tags: ['calendar_integration'],
        summary: 'Get up to 3 events in the next 7 days sorted by their start timestamp ascending',
        description: 'Required capability: `mutual-calendar-events`',
        operationId: 'calendar_integration-get-mutual-events',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.callGetPeersForCallParams,
    headers: OcsModel.callGetPeersForCallHeaders,
    response: { 200: OcsModel.callGetPeersForCallResponse200 },
    detail: {
      tags: ['call'],
      summary: 'Get the peers for a call',
      operationId: 'call-get-peers-for-call',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.callUpdateCallFlagsParams,
    headers: OcsModel.callUpdateCallFlagsHeaders,
    body: OcsModel.callUpdateCallFlagsBody,
    response: {
      200: OcsModel.callUpdateCallFlagsResponse200,
      400: OcsModel.callUpdateCallFlagsResponse400,
      404: OcsModel.callUpdateCallFlagsResponse404,
    },
    detail: {
      tags: ['call'],
      summary: 'Update the in-call flags',
      operationId: 'call-update-call-flags',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.callJoinCallParams,
    headers: OcsModel.callJoinCallHeaders,
    body: OcsModel.callJoinCallBody,
    response: {
      200: OcsModel.callJoinCallResponse200,
      400: OcsModel.callJoinCallResponse400,
      403: OcsModel.callJoinCallResponse403,
      404: OcsModel.callJoinCallResponse404,
    },
    detail: {
      tags: ['call'],
      summary: 'Join a call',
      operationId: 'call-join-call',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.callLeaveCallParams,
      query: OcsModel.callLeaveCallQuery,
      headers: OcsModel.callLeaveCallHeaders,
      response: { 200: OcsModel.callLeaveCallResponse200, 404: OcsModel.callLeaveCallResponse404 },
      detail: {
        tags: ['call'],
        summary: 'Leave a call',
        operationId: 'call-leave-call',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/download',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.callDownloadParticipantsForCallParams,
      query: OcsModel.callDownloadParticipantsForCallQuery,
      headers: OcsModel.callDownloadParticipantsForCallHeaders,
      response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
      detail: {
        tags: ['call'],
        summary: 'Download the list of current call participants',
        description: 'Required capability: `download-call-participants`',
        operationId: 'call-download-participants-for-call',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.callUpdateFederatedCallFlagsParams,
      headers: OcsModel.callUpdateFederatedCallFlagsHeaders,
      body: OcsModel.callUpdateFederatedCallFlagsBody,
      response: {
        200: OcsModel.callUpdateFederatedCallFlagsResponse200,
        400: OcsModel.callUpdateFederatedCallFlagsResponse400,
        404: OcsModel.callUpdateFederatedCallFlagsResponse404,
      },
      detail: {
        tags: ['call'],
        summary:
          'Update the in-call flags on the host server using the session id of the federated user',
        operationId: 'call-update-federated-call-flags',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.callJoinFederatedCallParams,
      headers: OcsModel.callJoinFederatedCallHeaders,
      body: OcsModel.callJoinFederatedCallBody,
      response: {
        200: OcsModel.callJoinFederatedCallResponse200,
        400: OcsModel.callJoinFederatedCallResponse400,
        404: OcsModel.callJoinFederatedCallResponse404,
      },
      detail: {
        tags: ['call'],
        summary: 'Join call on the host server using the session id of the federated user',
        operationId: 'call-join-federated-call',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/federation',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.callLeaveFederatedCallParams,
      query: OcsModel.callLeaveFederatedCallQuery,
      headers: OcsModel.callLeaveFederatedCallHeaders,
      response: {
        200: OcsModel.callLeaveFederatedCallResponse200,
        404: OcsModel.callLeaveFederatedCallResponse404,
      },
      detail: {
        tags: ['call'],
        summary: 'Leave a call on the host server using the session id of the federated user',
        operationId: 'call-leave-federated-call',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/ring/:attendeeId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.callRingAttendeeParams,
      headers: OcsModel.callRingAttendeeHeaders,
      response: {
        200: OcsModel.callRingAttendeeResponse200,
        400: OcsModel.callRingAttendeeResponse400,
        404: OcsModel.callRingAttendeeResponse404,
      },
      detail: {
        tags: ['call'],
        summary: 'Ring an attendee',
        operationId: 'call-ring-attendee',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/dialout/:attendeeId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.callSipDialOutParams,
      headers: OcsModel.callSipDialOutHeaders,
      response: {
        201: OcsModel.callSipDialOutResponse201,
        400: OcsModel.callSipDialOutResponse400,
        404: OcsModel.callSipDialOutResponse404,
        501: OcsModel.callSipDialOutResponse501,
      },
      detail: {
        tags: ['call'],
        summary: 'Call a SIP dial-out attendee',
        operationId: 'call-sip-dial-out',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/call/:token/notification-state',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.callNotificationStateParams,
      headers: OcsModel.callNotificationStateHeaders,
      response: {
        200: OcsModel.callNotificationStateResponse200,
        201: OcsModel.callNotificationStateResponse201,
        401: OcsModel.callNotificationStateResponse401,
        403: OcsModel.callNotificationStateResponse403,
        404: OcsModel.callNotificationStateResponse404,
      },
      detail: {
        tags: ['call'],
        summary: 'Check the expected state of a call notification',
        description: 'Required capability: `call-notification-state-api`',
        operationId: 'call_notification-state',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.chatReceiveMessagesParams,
    query: OcsModel.chatReceiveMessagesQuery,
    headers: OcsModel.chatReceiveMessagesHeaders,
    response: {
      200: OcsModel.chatReceiveMessagesResponse200,
      304: t.Void(),
      404: OcsModel.chatReceiveMessagesResponse404,
    },
    detail: {
      tags: ['chat'],
      summary: 'Receives chat messages from the given room',
      description:
        '- Receiving the history ($lookIntoFuture=0): The next $limit messages after $lastKnownMessageId will be returned. The new $lastKnownMessageId for the follow up query is available as `X-Chat-Last-Given` header.\n- Looking into the future ($lookIntoFuture=1): If there are currently no messages the response will not be sent immediately. Instead, HTTP connection will be kept open waiting for new messages to arrive and, when they do, then the response will be sent. The connection will not be kept open indefinitely, though; the number of seconds to wait for new messages to arrive can be set using the timeout parameter; the default timeout is 30 seconds, maximum timeout is 60 seconds. If the timeout ends a successful but empty response will be sent. If messages have been returned (status=200) the new $lastKnownMessageId for the follow up query is available as `X-Chat-Last-Given` header.\nThe limit specifies the maximum number of messages that will be returned, although the actual number of returned messages could be lower if some messages are not visible to the participant. Note that if none of the messages are visible to the participant the returned number of messages will be 0, yet the status will still be 200. Also note that `X-Chat-Last-Given` may reference a message not visible and thus not returned, but it should be used nevertheless as the $lastKnownMessageId for the follow-up query.',
      operationId: 'chat-receive-messages',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.chatSendMessageParams,
    headers: OcsModel.chatSendMessageHeaders,
    body: OcsModel.chatSendMessageBody,
    response: {
      201: OcsModel.chatSendMessageResponse201,
      400: OcsModel.chatSendMessageResponse400,
      403: OcsModel.chatSendMessageResponse403,
      404: OcsModel.chatSendMessageResponse404,
      413: OcsModel.chatSendMessageResponse413,
      429: OcsModel.chatSendMessageResponse429,
      502: OcsModel.chatSendMessageResponse502,
    },
    detail: {
      tags: ['chat'],
      summary: 'Sends a new chat message to the given room',
      description:
        'The author and timestamp are automatically set to the current user/guest and time.',
      operationId: 'chat-send-message',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.chatClearHistoryParams,
    headers: OcsModel.chatClearHistoryHeaders,
    response: {
      200: OcsModel.chatClearHistoryResponse200,
      202: OcsModel.chatClearHistoryResponse202,
      401: OcsModel.chatClearHistoryResponse401,
      403: OcsModel.chatClearHistoryResponse403,
    },
    detail: {
      tags: ['chat'],
      summary: 'Clear the chat history',
      operationId: 'chat-clear-history',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatGetScheduledMessagesParams,
      headers: OcsModel.chatGetScheduledMessagesHeaders,
      response: {
        200: OcsModel.chatGetScheduledMessagesResponse200,
        401: OcsModel.chatGetScheduledMessagesResponse401,
        404: OcsModel.chatGetScheduledMessagesResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Get all scheduled messages of a given room and participant',
        description:
          'The author and timestamp are automatically set to the current user and time.\nRequired capability: `scheduled-messages`',
        operationId: 'chat-get-scheduled-messages',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatScheduleMessageParams,
      headers: OcsModel.chatScheduleMessageHeaders,
      body: OcsModel.chatScheduleMessageBody,
      response: {
        201: OcsModel.chatScheduleMessageResponse201,
        400: OcsModel.chatScheduleMessageResponse400,
        401: OcsModel.chatScheduleMessageResponse401,
        403: OcsModel.chatScheduleMessageResponse403,
        404: OcsModel.chatScheduleMessageResponse404,
        413: OcsModel.chatScheduleMessageResponse413,
      },
      detail: {
        tags: ['chat'],
        summary: 'Schedules the sending of a new chat message to the given room',
        description:
          'The author and timestamp are automatically set to the current user and time.\nRequired capability: `scheduled-messages`',
        operationId: 'chat-schedule-message',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule/:messageId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatEditScheduledMessageParams,
      headers: OcsModel.chatEditScheduledMessageHeaders,
      body: OcsModel.chatEditScheduledMessageBody,
      response: {
        202: OcsModel.chatEditScheduledMessageResponse202,
        400: OcsModel.chatEditScheduledMessageResponse400,
        401: OcsModel.chatEditScheduledMessageResponse401,
        404: OcsModel.chatEditScheduledMessageResponse404,
        413: OcsModel.chatEditScheduledMessageResponse413,
      },
      detail: {
        tags: ['chat'],
        summary: 'Update a scheduled message',
        description: 'Required capability: `scheduled-messages`',
        operationId: 'chat-edit-scheduled-message',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/schedule/:messageId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatDeleteScheduleMessageParams,
      headers: OcsModel.chatDeleteScheduleMessageHeaders,
      response: {
        200: OcsModel.chatDeleteScheduleMessageResponse200,
        401: OcsModel.chatDeleteScheduleMessageResponse401,
        404: OcsModel.chatDeleteScheduleMessageResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Delete a scheduled message',
        description: 'Required capability: `scheduled-messages`',
        operationId: 'chat-delete-schedule-message',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatGetObjectsSharedInRoomParams,
      query: OcsModel.chatGetObjectsSharedInRoomQuery,
      headers: OcsModel.chatGetObjectsSharedInRoomHeaders,
      response: { 200: OcsModel.chatGetObjectsSharedInRoomResponse200 },
      detail: {
        tags: ['chat'],
        summary: 'Get objects that are shared in the room',
        description:
          'Federated conversations are supported with the `federated-shared-items` capability',
        operationId: 'chat-get-objects-shared-in-room',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatShareObjectToChatParams,
      headers: OcsModel.chatShareObjectToChatHeaders,
      body: OcsModel.chatShareObjectToChatBody,
      response: {
        201: OcsModel.chatShareObjectToChatResponse201,
        400: OcsModel.chatShareObjectToChatResponse400,
        404: OcsModel.chatShareObjectToChatResponse404,
        413: OcsModel.chatShareObjectToChatResponse413,
      },
      detail: {
        tags: ['chat'],
        summary: 'Sends a rich-object to the given room',
        description:
          'The author and timestamp are automatically set to the current user/guest and time.',
        operationId: 'chat-share-object-to-chat',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/summarize',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatSummarizeChatParams,
      headers: OcsModel.chatSummarizeChatHeaders,
      body: OcsModel.chatSummarizeChatBody,
      response: {
        201: OcsModel.chatSummarizeChatResponse201,
        204: t.Void(),
        400: OcsModel.chatSummarizeChatResponse400,
        500: t.Void(),
      },
      detail: {
        tags: ['chat'],
        summary: 'Summarize the next bunch of chat messages from a given offset',
        description: 'Required capability: `chat-summary-api`',
        operationId: 'chat-summarize-chat',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/context',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatGetMessageContextParams,
      query: OcsModel.chatGetMessageContextQuery,
      headers: OcsModel.chatGetMessageContextHeaders,
      response: {
        200: OcsModel.chatGetMessageContextResponse200,
        304: t.Void(),
        404: OcsModel.chatGetMessageContextResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Get the context of a message',
        operationId: 'chat-get-message-context',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatEditMessageParams,
      headers: OcsModel.chatEditMessageHeaders,
      body: OcsModel.chatEditMessageBody,
      response: {
        200: OcsModel.chatEditMessageResponse200,
        202: OcsModel.chatEditMessageResponse202,
        400: OcsModel.chatEditMessageResponse400,
        403: OcsModel.chatEditMessageResponse403,
        404: OcsModel.chatEditMessageResponse404,
        405: OcsModel.chatEditMessageResponse405,
        413: OcsModel.chatEditMessageResponse413,
        502: OcsModel.chatEditMessageResponse502,
      },
      detail: {
        tags: ['chat'],
        summary: 'Edit a chat message',
        operationId: 'chat-edit-message',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatDeleteMessageParams,
      headers: OcsModel.chatDeleteMessageHeaders,
      response: {
        200: OcsModel.chatDeleteMessageResponse200,
        202: OcsModel.chatDeleteMessageResponse202,
        400: OcsModel.chatDeleteMessageResponse400,
        403: OcsModel.chatDeleteMessageResponse403,
        404: OcsModel.chatDeleteMessageResponse404,
        405: OcsModel.chatDeleteMessageResponse405,
        502: OcsModel.chatDeleteMessageResponse502,
      },
      detail: {
        tags: ['chat'],
        summary: 'Delete a chat message',
        operationId: 'chat-delete-message',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatGetReminderParams,
      headers: OcsModel.chatGetReminderHeaders,
      response: {
        200: OcsModel.chatGetReminderResponse200,
        401: OcsModel.chatGetReminderResponse401,
        404: OcsModel.chatGetReminderResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Get the reminder for a chat message',
        operationId: 'chat-get-reminder',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatSetReminderParams,
      headers: OcsModel.chatSetReminderHeaders,
      body: OcsModel.chatSetReminderBody,
      response: {
        201: OcsModel.chatSetReminderResponse201,
        401: OcsModel.chatSetReminderResponse401,
        404: OcsModel.chatSetReminderResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Set a reminder for a chat message',
        operationId: 'chat-set-reminder',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/reminder',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatDeleteReminderParams,
      headers: OcsModel.chatDeleteReminderHeaders,
      response: {
        200: OcsModel.chatDeleteReminderResponse200,
        401: OcsModel.chatDeleteReminderResponse401,
        404: OcsModel.chatDeleteReminderResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Delete a chat reminder',
        operationId: 'chat-delete-reminder',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/upcoming-reminders',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatGetUpcomingRemindersParams,
      headers: OcsModel.chatGetUpcomingRemindersHeaders,
      response: {
        200: OcsModel.chatGetUpcomingRemindersResponse200,
        401: OcsModel.chatGetUpcomingRemindersResponse401,
      },
      detail: {
        tags: ['chat'],
        summary: 'Get all upcoming reminders',
        description: 'Required capability: `upcoming-reminders`',
        operationId: 'chat-get-upcoming-reminders',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/read',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatSetReadMarkerParams,
      headers: OcsModel.chatSetReadMarkerHeaders,
      body: OcsModel.chatSetReadMarkerBody,
      response: { 200: OcsModel.chatSetReadMarkerResponse200 },
      detail: {
        tags: ['chat'],
        summary: 'Set the read marker to a specific message',
        operationId: 'chat-set-read-marker',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/read', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.chatMarkUnreadParams,
    headers: OcsModel.chatMarkUnreadHeaders,
    response: { 200: OcsModel.chatMarkUnreadResponse200 },
    detail: {
      tags: ['chat'],
      summary: 'Mark a chat as unread',
      operationId: 'chat-mark-unread',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/share/overview',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatGetObjectsSharedInRoomOverviewParams,
      query: OcsModel.chatGetObjectsSharedInRoomOverviewQuery,
      headers: OcsModel.chatGetObjectsSharedInRoomOverviewHeaders,
      response: { 200: OcsModel.chatGetObjectsSharedInRoomOverviewResponse200 },
      detail: {
        tags: ['chat'],
        summary: 'Get objects that are shared in the room overview',
        description:
          'Federated conversations are supported with the `federated-shared-items` capability',
        operationId: 'chat-get-objects-shared-in-room-overview',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatPinMessageParams,
      headers: OcsModel.chatPinMessageHeaders,
      body: OcsModel.chatPinMessageBody,
      response: {
        200: OcsModel.chatPinMessageResponse200,
        400: OcsModel.chatPinMessageResponse400,
        404: OcsModel.chatPinMessageResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Pin a message in a chat as a moderator',
        description: 'Required capability: `pinned-messages`',
        operationId: 'chat-pin-message',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatUnpinMessageParams,
      headers: OcsModel.chatUnpinMessageHeaders,
      response: {
        200: OcsModel.chatUnpinMessageResponse200,
        400: OcsModel.chatUnpinMessageResponse400,
        404: OcsModel.chatUnpinMessageResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Unpin a message in a chat as a moderator',
        description: 'Required capability: `pinned-messages`',
        operationId: 'chat-unpin-message',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/:messageId/pin/self',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatHidePinnedMessageParams,
      headers: OcsModel.chatHidePinnedMessageHeaders,
      response: {
        200: OcsModel.chatHidePinnedMessageResponse200,
        404: OcsModel.chatHidePinnedMessageResponse404,
      },
      detail: {
        tags: ['chat'],
        summary: 'Hide a message in a chat as a user',
        description: 'Required capability: `pinned-messages`',
        operationId: 'chat-hide-pinned-message',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/mentions',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatMentionsParams,
      query: OcsModel.chatMentionsQuery,
      headers: OcsModel.chatMentionsHeaders,
      response: { 200: OcsModel.chatMentionsResponse200 },
      detail: {
        tags: ['chat'],
        summary: 'Search for mentions',
        operationId: 'chat-mentions',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/attachment/folder',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatProbeAttachmentFolderParams,
      headers: OcsModel.chatProbeAttachmentFolderHeaders,
      body: OcsModel.chatProbeAttachmentFolderBody,
      response: {
        200: OcsModel.chatProbeAttachmentFolderResponse200,
        401: OcsModel.chatProbeAttachmentFolderResponse401,
        500: OcsModel.chatProbeAttachmentFolderResponse500,
        501: OcsModel.chatProbeAttachmentFolderResponse501,
        507: OcsModel.chatProbeAttachmentFolderResponse507,
      },
      detail: {
        tags: ['chat'],
        summary: 'Prepare the conversation attachment folder and probe filename conflicts',
        description:
          "Creates the caller's conversation subfolder (and the room share) if not yet present, then creates or returns a Draft folder for staging uploads. Simulates the rename-on-conflict logic for each requested filename without requiring the files to already exist.\nThe returned `folder` is the Draft path — a staging area that is NOT shared with the room, so other participants cannot see in-progress uploads or files from aborted messages. Files are moved into the shared subfolder atomically when the attachment endpoint is called.\nRecommended client flow: 1. Call this endpoint to obtain the Draft folder path and predicted final names. 2. Display the predicted names as accessibility placeholders immediately. 3. Upload each file to a random temporary name (e.g. a UUID) inside the returned Draft folder — do NOT upload to the predicted final name. 4. Call the attachment endpoint with the temp path as `filePath` and the original desired name as `fileName`. The server moves the file from Draft into the shared subfolder, resolves any conflicts, and posts the message.",
        operationId: 'chat-probe-attachment-folder',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/attachment',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.chatPostAttachmentToRoomParams,
      headers: OcsModel.chatPostAttachmentToRoomHeaders,
      body: OcsModel.chatPostAttachmentToRoomBody,
      response: {
        200: OcsModel.chatPostAttachmentToRoomResponse200,
        400: OcsModel.chatPostAttachmentToRoomResponse400,
        401: OcsModel.chatPostAttachmentToRoomResponse401,
        404: OcsModel.chatPostAttachmentToRoomResponse404,
        422: OcsModel.chatPostAttachmentToRoomResponse422,
        500: OcsModel.chatPostAttachmentToRoomResponse500,
        501: OcsModel.chatPostAttachmentToRoomResponse501,
        507: OcsModel.chatPostAttachmentToRoomResponse507,
      },
      detail: {
        tags: ['chat'],
        summary: 'Post a file from the conversation Draft folder as a chat message',
        description:
          'The file must be inside the Draft folder returned by the probe endpoint. This endpoint moves the file from Draft into the shared conversation subfolder (resolving any name conflicts), creates the chat message, and returns the actual final filename. The subfolder is shared with the room via a folder-level TYPE_ROOM share — no per-file share is created, keeping the Share Overview clean.',
        operationId: 'chat-post-attachment-to-room',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.conversationTagGetTagsParams,
    headers: OcsModel.conversationTagGetTagsHeaders,
    response: {
      200: OcsModel.conversationTagGetTagsResponse200,
      401: OcsModel.conversationTagGetTagsResponse401,
    },
    detail: {
      tags: ['conversation_tag'],
      summary: 'Get all conversation tags for the current user',
      description: 'Required capability: `conversation-tags`',
      operationId: 'conversation_tag-get-tags',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.conversationTagCreateTagParams,
    headers: OcsModel.conversationTagCreateTagHeaders,
    body: OcsModel.conversationTagCreateTagBody,
    response: {
      201: OcsModel.conversationTagCreateTagResponse201,
      400: OcsModel.conversationTagCreateTagResponse400,
      401: OcsModel.conversationTagCreateTagResponse401,
    },
    detail: {
      tags: ['conversation_tag'],
      summary: 'Create a new conversation tag',
      description: 'Required capability: `conversation-tags`',
      operationId: 'conversation_tag-create-tag',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.conversationTagUpdateTagParams,
    headers: OcsModel.conversationTagUpdateTagHeaders,
    body: OcsModel.conversationTagUpdateTagBody,
    response: {
      200: OcsModel.conversationTagUpdateTagResponse200,
      400: OcsModel.conversationTagUpdateTagResponse400,
      401: OcsModel.conversationTagUpdateTagResponse401,
      404: OcsModel.conversationTagUpdateTagResponse404,
    },
    detail: {
      tags: ['conversation_tag'],
      summary: 'Update a conversation tag',
      description: 'Required capability: `conversation-tags`',
      operationId: 'conversation_tag-update-tag',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.conversationTagDeleteTagParams,
    headers: OcsModel.conversationTagDeleteTagHeaders,
    response: {
      200: OcsModel.conversationTagDeleteTagResponse200,
      400: OcsModel.conversationTagDeleteTagResponse400,
      401: OcsModel.conversationTagDeleteTagResponse401,
      404: OcsModel.conversationTagDeleteTagResponse404,
    },
    detail: {
      tags: ['conversation_tag'],
      summary: 'Delete a conversation tag',
      description: 'Required capability: `conversation-tags`',
      operationId: 'conversation_tag-delete-tag',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/spreed/api/:apiVersion/tags/reorder', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.conversationTagReorderTagsParams,
    headers: OcsModel.conversationTagReorderTagsHeaders,
    body: OcsModel.conversationTagReorderTagsBody,
    response: {
      200: OcsModel.conversationTagReorderTagsResponse200,
      401: OcsModel.conversationTagReorderTagsResponse401,
    },
    detail: {
      tags: ['conversation_tag'],
      summary: 'Reorder conversation tags',
      description: 'Required capability: `conversation-tags`',
      operationId: 'conversation_tag-reorder-tags',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/tags/:tagId/collapsed',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.conversationTagUpdateTagCollapsedParams,
      headers: OcsModel.conversationTagUpdateTagCollapsedHeaders,
      body: OcsModel.conversationTagUpdateTagCollapsedBody,
      response: {
        200: OcsModel.conversationTagUpdateTagCollapsedResponse200,
        401: OcsModel.conversationTagUpdateTagCollapsedResponse401,
        404: OcsModel.conversationTagUpdateTagCollapsedResponse404,
      },
      detail: {
        tags: ['conversation_tag'],
        summary: 'Set the collapsed state of a conversation tag',
        description: 'Required capability: `conversation-tags`',
        operationId: 'conversation_tag-update-tag-collapsed',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/file/:fileId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.filesIntegrationGetRoomByFileIdParams,
    headers: OcsModel.filesIntegrationGetRoomByFileIdHeaders,
    response: {
      200: OcsModel.filesIntegrationGetRoomByFileIdResponse200,
      400: OcsModel.filesIntegrationGetRoomByFileIdResponse400,
      401: OcsModel.filesIntegrationGetRoomByFileIdResponse401,
      404: OcsModel.filesIntegrationGetRoomByFileIdResponse404,
    },
    detail: {
      tags: ['files_integration'],
      summary: 'Get the token of the room associated to the given file id',
      description:
        'This is the counterpart of self::getRoomByShareToken() for file ids instead of share tokens, although both return the same room token if the given file id and share token refer to the same file.\nIf there is no room associated to the given file id a new room is created; the new room is a public room associated with a "file" object with the given file id. Unlike normal rooms in which the owner is the user that created the room these are special rooms without owner (although self joined users with direct access to the file become persistent participants automatically when they join until they explicitly leave or no longer have access to the file).\nIn any case, to create or even get the token of the room, the file must be shared and the user must be the owner of a public share of the file (like a link share, for example) or have direct access to that file; an error is returned otherwise. A user has direct access to a file if they have access to it (or to an ancestor) through a user, group, circle or room share (but not through a link share, for example), or if they are the owner of such a file.',
      operationId: 'files_integration-get-room-by-file-id',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/publicshare/:shareToken',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.filesIntegrationGetRoomByShareTokenParams,
      headers: OcsModel.filesIntegrationGetRoomByShareTokenHeaders,
      response: {
        200: OcsModel.filesIntegrationGetRoomByShareTokenResponse200,
        400: OcsModel.filesIntegrationGetRoomByShareTokenResponse400,
        404: OcsModel.filesIntegrationGetRoomByShareTokenResponse404,
      },
      detail: {
        tags: ['files_integration'],
        summary: 'Returns the token of the room associated to the file of the given share token',
        description:
          'This is the counterpart of self::getRoomByFileId() for share tokens instead of file ids, although both return the same room token if the given file id and share token refer to the same file.\nIf there is no room associated to the file id of the given share token a new room is created; the new room is a public room associated with a "file" object with the file id of the given share token. Unlike normal rooms in which the owner is the user that created the room these are special rooms without owner (although self joined users with direct access to the file become persistent participants automatically when they join until they explicitly leave or no longer have access to the file).\nIn any case, to create or even get the token of the room, the file must be publicly shared (like a link share, for example); an error is returned otherwise.\nBesides the token of the room this also returns the current user ID and display name, if any; this is needed by the Talk sidebar to know the actual current user, as the public share page uses the incognito mode and thus logged-in users as seen as guests.',
        operationId: 'files_integration-get-room-by-share-token',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/guest/:token/name',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.guestSetDisplayNameParams,
      headers: OcsModel.guestSetDisplayNameHeaders,
      body: OcsModel.guestSetDisplayNameBody,
      response: {
        200: OcsModel.guestSetDisplayNameResponse200,
        403: OcsModel.guestSetDisplayNameResponse403,
        404: OcsModel.guestSetDisplayNameResponse404,
      },
      detail: {
        tags: ['guest'],
        summary: 'Set the display name as a guest',
        operationId: 'guest-set-display-name',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.liveTranscriptionEnableParams,
      headers: OcsModel.liveTranscriptionEnableHeaders,
      response: {
        200: OcsModel.liveTranscriptionEnableResponse200,
        400: OcsModel.liveTranscriptionEnableResponse400,
      },
      detail: {
        tags: ['live_transcription'],
        summary: 'Enable the live transcription',
        operationId: 'live_transcription-enable',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.liveTranscriptionDisableParams,
      headers: OcsModel.liveTranscriptionDisableHeaders,
      response: {
        200: OcsModel.liveTranscriptionDisableResponse200,
        400: OcsModel.liveTranscriptionDisableResponse400,
      },
      detail: {
        tags: ['live_transcription'],
        summary: 'Disable the live transcription',
        operationId: 'live_transcription-disable',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/languages',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.liveTranscriptionGetAvailableLanguagesParams,
      headers: OcsModel.liveTranscriptionGetAvailableLanguagesHeaders,
      response: {
        200: OcsModel.liveTranscriptionGetAvailableLanguagesResponse200,
        400: OcsModel.liveTranscriptionGetAvailableLanguagesResponse400,
      },
      detail: {
        tags: ['live_transcription'],
        summary: 'Get available languages for live transcriptions',
        operationId: 'live_transcription-get-available-languages',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/translation-languages',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.liveTranscriptionGetAvailableTranslationLanguagesParams,
      headers: OcsModel.liveTranscriptionGetAvailableTranslationLanguagesHeaders,
      response: {
        200: OcsModel.liveTranscriptionGetAvailableTranslationLanguagesResponse200,
        400: OcsModel.liveTranscriptionGetAvailableTranslationLanguagesResponse400,
      },
      detail: {
        tags: ['live_transcription'],
        summary: 'Get available languages for live translations',
        description:
          'The returned array provides a list of origin languages ("originLanguages") and a list of target languages ("targetLanguages"). Any origin language can be translated to any target language.\nThe origin language list can contain "detect_language" as a special value indicating auto-detection support.\nor translations are not supported.',
        operationId: 'live_transcription-get-available-translation-languages',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token/language',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.liveTranscriptionSetLanguageParams,
      headers: OcsModel.liveTranscriptionSetLanguageHeaders,
      body: OcsModel.liveTranscriptionSetLanguageBody,
      response: {
        200: OcsModel.liveTranscriptionSetLanguageResponse200,
        400: OcsModel.liveTranscriptionSetLanguageResponse400,
        403: OcsModel.liveTranscriptionSetLanguageResponse403,
      },
      detail: {
        tags: ['live_transcription'],
        summary: 'Set language for live transcriptions',
        operationId: 'live_transcription-set-language',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/live-transcription/:token/target-language',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.liveTranscriptionSetTargetLanguageParams,
      headers: OcsModel.liveTranscriptionSetTargetLanguageHeaders,
      body: OcsModel.liveTranscriptionSetTargetLanguageBody,
      response: {
        200: OcsModel.liveTranscriptionSetTargetLanguageResponse200,
        400: OcsModel.liveTranscriptionSetTargetLanguageResponse400,
      },
      detail: {
        tags: ['live_transcription'],
        summary: 'Set target language for live translations',
        description:
          'Each participant can set the language in which they want to receive the translations.\nSetting the target language is possible only during a call and immediately enables the translations. Translations can be disabled by sending a null value as the language id.\ntranslations are not supported.',
        operationId: 'live_transcription-set-target-language',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matrixAccountGetAccountParams,
    headers: OcsModel.matrixAccountGetAccountHeaders,
    response: {
      200: OcsModel.matrixAccountGetAccountResponse200,
      401: OcsModel.matrixAccountGetAccountResponse401,
    },
    detail: {
      tags: ['matrix_account'],
      summary: 'Get the linked Matrix account and the homeservers an account can be linked on',
      description:
        'The access token of the linked account is checked with the homeserver, the result is reused for 5 minutes.\nThe login types of the homeservers are reused for an hour.',
      operationId: 'matrix_account-get-account',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAccountReloginAccountParams,
      headers: OcsModel.matrixAccountReloginAccountHeaders,
      body: OcsModel.matrixAccountReloginAccountBody,
      response: {
        200: OcsModel.matrixAccountReloginAccountResponse200,
        400: OcsModel.matrixAccountReloginAccountResponse400,
        401: OcsModel.matrixAccountReloginAccountResponse401,
        403: OcsModel.matrixAccountReloginAccountResponse403,
        404: OcsModel.matrixAccountReloginAccountResponse404,
        502: OcsModel.matrixAccountReloginAccountResponse502,
      },
      detail: {
        tags: ['matrix_account'],
        summary: 'Log in again after the homeserver rejected the access token',
        operationId: 'matrix_account-relogin-account',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAccountLinkAccountParams,
      headers: OcsModel.matrixAccountLinkAccountHeaders,
      body: OcsModel.matrixAccountLinkAccountBody,
      response: {
        201: OcsModel.matrixAccountLinkAccountResponse201,
        400: OcsModel.matrixAccountLinkAccountResponse400,
        401: OcsModel.matrixAccountLinkAccountResponse401,
        403: OcsModel.matrixAccountLinkAccountResponse403,
        502: OcsModel.matrixAccountLinkAccountResponse502,
      },
      detail: {
        tags: ['matrix_account'],
        summary: 'Link a Matrix account with a password login, the password is not stored',
        operationId: 'matrix_account-link-account',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matrixAccountUnlinkAccountParams,
    headers: OcsModel.matrixAccountUnlinkAccountHeaders,
    response: {
      200: OcsModel.matrixAccountUnlinkAccountResponse200,
      401: OcsModel.matrixAccountUnlinkAccountResponse401,
      404: OcsModel.matrixAccountUnlinkAccountResponse404,
    },
    detail: {
      tags: ['matrix_account'],
      summary: 'Unlink the Matrix account and log Talk out on the homeserver',
      operationId: 'matrix_account-unlink-account',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/check',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAccountCheckConnectionParams,
      headers: OcsModel.matrixAccountCheckConnectionHeaders,
      response: {
        200: OcsModel.matrixAccountCheckConnectionResponse200,
        401: OcsModel.matrixAccountCheckConnectionResponse401,
        404: OcsModel.matrixAccountCheckConnectionResponse404,
      },
      detail: {
        tags: ['matrix_account'],
        summary: 'Check the connection to the homeserver again',
        operationId: 'matrix_account-check-connection',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAccountGetVerificationParams,
      headers: OcsModel.matrixAccountGetVerificationHeaders,
      response: {
        200: OcsModel.matrixAccountGetVerificationResponse200,
        401: OcsModel.matrixAccountGetVerificationResponse401,
        404: OcsModel.matrixAccountGetVerificationResponse404,
      },
      detail: {
        tags: ['matrix_account'],
        summary:
          'Get the state of the verification, after checking the homeserver for answers of the other device',
        operationId: 'matrix_account-get-verification',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAccountConfirmVerificationParams,
      headers: OcsModel.matrixAccountConfirmVerificationHeaders,
      response: {
        200: OcsModel.matrixAccountConfirmVerificationResponse200,
        400: OcsModel.matrixAccountConfirmVerificationResponse400,
        401: OcsModel.matrixAccountConfirmVerificationResponse401,
        404: OcsModel.matrixAccountConfirmVerificationResponse404,
        502: OcsModel.matrixAccountConfirmVerificationResponse502,
      },
      detail: {
        tags: ['matrix_account'],
        summary: 'Confirm that the emoji match the ones of the other device',
        operationId: 'matrix_account-confirm-verification',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAccountStartVerificationParams,
      headers: OcsModel.matrixAccountStartVerificationHeaders,
      response: {
        201: OcsModel.matrixAccountStartVerificationResponse201,
        400: OcsModel.matrixAccountStartVerificationResponse400,
        401: OcsModel.matrixAccountStartVerificationResponse401,
        404: OcsModel.matrixAccountStartVerificationResponse404,
        502: OcsModel.matrixAccountStartVerificationResponse502,
      },
      detail: {
        tags: ['matrix_account'],
        summary: 'Verify the device of Talk with another device of the user',
        description:
          'The other devices are asked to verify, the user accepts on one of them and compares the emoji. That device then cross-signs the device of Talk, so clients share the keys of encrypted rooms with it.',
        operationId: 'matrix_account-start-verification',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/verification',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAccountCancelVerificationParams,
      headers: OcsModel.matrixAccountCancelVerificationHeaders,
      response: {
        200: OcsModel.matrixAccountCancelVerificationResponse200,
        401: OcsModel.matrixAccountCancelVerificationResponse401,
        404: OcsModel.matrixAccountCancelVerificationResponse404,
        502: OcsModel.matrixAccountCancelVerificationResponse502,
      },
      detail: {
        tags: ['matrix_account'],
        summary: 'Cancel the verification, for example because the emoji do not match',
        operationId: 'matrix_account-cancel-verification',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/account/backup',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAccountRestoreBackupParams,
      headers: OcsModel.matrixAccountRestoreBackupHeaders,
      body: OcsModel.matrixAccountRestoreBackupBody,
      response: {
        200: OcsModel.matrixAccountRestoreBackupResponse200,
        400: OcsModel.matrixAccountRestoreBackupResponse400,
        401: OcsModel.matrixAccountRestoreBackupResponse401,
        404: OcsModel.matrixAccountRestoreBackupResponse404,
        502: OcsModel.matrixAccountRestoreBackupResponse502,
      },
      detail: {
        tags: ['matrix_account'],
        summary: 'Restore the keys of encrypted messages from the key backup of the Matrix account',
        description:
          'The recovery key (security key) unlocks the key backup. The key of the backup is kept, so keys that are missing later are looked up in it.',
        operationId: 'matrix_account-restore-backup',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/directory/rooms',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixRoomSearchRoomsParams,
      query: OcsModel.matrixRoomSearchRoomsQuery,
      headers: OcsModel.matrixRoomSearchRoomsHeaders,
      response: {
        200: OcsModel.matrixRoomSearchRoomsResponse200,
        401: OcsModel.matrixRoomSearchRoomsResponse401,
        404: OcsModel.matrixRoomSearchRoomsResponse404,
        429: OcsModel.matrixRoomSearchRoomsResponse429,
        502: OcsModel.matrixRoomSearchRoomsResponse502,
      },
      detail: {
        tags: ['matrix_room'],
        summary: 'Search the public room directory of the homeserver of the linked Matrix account',
        description: 'Spaces are left out, as they are not mirrored as conversations.',
        operationId: 'matrix_room-search-rooms',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/directory/users',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixRoomSearchUsersParams,
      query: OcsModel.matrixRoomSearchUsersQuery,
      headers: OcsModel.matrixRoomSearchUsersHeaders,
      response: {
        200: OcsModel.matrixRoomSearchUsersResponse200,
        401: OcsModel.matrixRoomSearchUsersResponse401,
        404: OcsModel.matrixRoomSearchUsersResponse404,
        429: OcsModel.matrixRoomSearchUsersResponse429,
        502: OcsModel.matrixRoomSearchUsersResponse502,
      },
      detail: {
        tags: ['matrix_room'],
        summary:
          'Search users in the user directory of the homeserver of the linked Matrix account',
        description:
          'The homeserver decides which users it finds, e.g. Synapse only finds users who share a room with the searching user or are in a public room unless `user_directory.search_all_users` is enabled.',
        operationId: 'matrix_room-search-users',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/invite/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matrixRoomAcceptInviteParams,
    headers: OcsModel.matrixRoomAcceptInviteHeaders,
    response: {
      200: OcsModel.matrixRoomAcceptInviteResponse200,
      401: OcsModel.matrixRoomAcceptInviteResponse401,
      404: OcsModel.matrixRoomAcceptInviteResponse404,
      502: OcsModel.matrixRoomAcceptInviteResponse502,
    },
    detail: {
      tags: ['matrix_room'],
      summary: 'Accept an invite to a Matrix room',
      operationId: 'matrix_room-accept-invite',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/invite/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixRoomDeclineInviteParams,
      headers: OcsModel.matrixRoomDeclineInviteHeaders,
      response: {
        200: OcsModel.matrixRoomDeclineInviteResponse200,
        401: OcsModel.matrixRoomDeclineInviteResponse401,
        404: OcsModel.matrixRoomDeclineInviteResponse404,
        502: OcsModel.matrixRoomDeclineInviteResponse502,
      },
      detail: {
        tags: ['matrix_room'],
        summary: 'Decline an invite to a Matrix room',
        operationId: 'matrix_room-decline-invite',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/room', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matrixRoomCreateRoomParams,
    headers: OcsModel.matrixRoomCreateRoomHeaders,
    body: OcsModel.matrixRoomCreateRoomBody,
    response: {
      201: OcsModel.matrixRoomCreateRoomResponse201,
      400: OcsModel.matrixRoomCreateRoomResponse400,
      401: OcsModel.matrixRoomCreateRoomResponse401,
      404: OcsModel.matrixRoomCreateRoomResponse404,
      502: OcsModel.matrixRoomCreateRoomResponse502,
    },
    detail: {
      tags: ['matrix_room'],
      summary: 'Create a Matrix room or a direct chat with a Matrix user',
      operationId: 'matrix_room-create-room',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/room/join',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixRoomJoinRoomParams,
      headers: OcsModel.matrixRoomJoinRoomHeaders,
      body: OcsModel.matrixRoomJoinRoomBody,
      response: {
        200: OcsModel.matrixRoomJoinRoomResponse200,
        400: OcsModel.matrixRoomJoinRoomResponse400,
        401: OcsModel.matrixRoomJoinRoomResponse401,
        404: OcsModel.matrixRoomJoinRoomResponse404,
        502: OcsModel.matrixRoomJoinRoomResponse502,
      },
      detail: {
        tags: ['matrix_room'],
        summary: 'Join a Matrix room by its address',
        operationId: 'matrix_room-join-room',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matterbridgeGetBridgeOfRoomParams,
    headers: OcsModel.matterbridgeGetBridgeOfRoomHeaders,
    response: {
      200: OcsModel.matterbridgeGetBridgeOfRoomResponse200,
      401: OcsModel.matterbridgeGetBridgeOfRoomResponse401,
    },
    detail: {
      tags: ['matterbridge'],
      summary: 'Get bridge information of one room',
      operationId: 'matterbridge-get-bridge-of-room',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matterbridgeEditBridgeOfRoomParams,
    headers: OcsModel.matterbridgeEditBridgeOfRoomHeaders,
    body: OcsModel.matterbridgeEditBridgeOfRoomBody,
    response: {
      200: OcsModel.matterbridgeEditBridgeOfRoomResponse200,
      401: OcsModel.matterbridgeEditBridgeOfRoomResponse401,
      406: OcsModel.matterbridgeEditBridgeOfRoomResponse406,
    },
    detail: {
      tags: ['matterbridge'],
      summary: 'Edit bridge information of one room',
      operationId: 'matterbridge-edit-bridge-of-room',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matterbridgeDeleteBridgeOfRoomParams,
    headers: OcsModel.matterbridgeDeleteBridgeOfRoomHeaders,
    response: {
      200: OcsModel.matterbridgeDeleteBridgeOfRoomResponse200,
      401: OcsModel.matterbridgeDeleteBridgeOfRoomResponse401,
      406: OcsModel.matterbridgeDeleteBridgeOfRoomResponse406,
    },
    detail: {
      tags: ['matterbridge'],
      summary: 'Delete bridge of one room',
      operationId: 'matterbridge-delete-bridge-of-room',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/:token/process',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matterbridgeGetBridgeProcessStateParams,
      headers: OcsModel.matterbridgeGetBridgeProcessStateHeaders,
      response: {
        200: OcsModel.matterbridgeGetBridgeProcessStateResponse200,
        401: OcsModel.matterbridgeGetBridgeProcessStateResponse401,
      },
      detail: {
        tags: ['matterbridge'],
        summary: 'Get bridge process information',
        operationId: 'matterbridge-get-bridge-process-state',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.pollCreatePollParams,
    headers: OcsModel.pollCreatePollHeaders,
    body: OcsModel.pollCreatePollBody,
    response: {
      200: OcsModel.pollCreatePollResponse200,
      201: OcsModel.pollCreatePollResponse201,
      400: OcsModel.pollCreatePollResponse400,
    },
    detail: {
      tags: ['poll'],
      summary: 'Create a poll',
      operationId: 'poll-create-poll',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/draft/:pollId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.pollUpdateDraftPollParams,
      headers: OcsModel.pollUpdateDraftPollHeaders,
      body: OcsModel.pollUpdateDraftPollBody,
      response: {
        200: OcsModel.pollUpdateDraftPollResponse200,
        400: OcsModel.pollUpdateDraftPollResponse400,
        403: OcsModel.pollUpdateDraftPollResponse403,
        404: OcsModel.pollUpdateDraftPollResponse404,
      },
      detail: {
        tags: ['poll'],
        summary: 'Modify a draft poll',
        description: 'Required capability: `edit-draft-poll`',
        operationId: 'poll-update-draft-poll',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/drafts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.pollGetAllDraftPollsParams,
    headers: OcsModel.pollGetAllDraftPollsHeaders,
    response: {
      200: OcsModel.pollGetAllDraftPollsResponse200,
      403: OcsModel.pollGetAllDraftPollsResponse403,
      404: OcsModel.pollGetAllDraftPollsResponse404,
    },
    detail: {
      tags: ['poll'],
      summary: 'Get all drafted polls',
      description: 'Required capability: `talk-polls-drafts`',
      operationId: 'poll-get-all-draft-polls',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.pollShowPollParams,
    headers: OcsModel.pollShowPollHeaders,
    response: { 200: OcsModel.pollShowPollResponse200, 404: OcsModel.pollShowPollResponse404 },
    detail: {
      tags: ['poll'],
      summary: 'Get a poll',
      operationId: 'poll-show-poll',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.pollVotePollParams,
      headers: OcsModel.pollVotePollHeaders,
      body: OcsModel.pollVotePollBody,
      response: {
        200: OcsModel.pollVotePollResponse200,
        400: OcsModel.pollVotePollResponse400,
        404: OcsModel.pollVotePollResponse404,
      },
      detail: {
        tags: ['poll'],
        summary: 'Vote on a poll',
        operationId: 'poll-vote-poll',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.pollClosePollParams,
      headers: OcsModel.pollClosePollHeaders,
      response: {
        200: OcsModel.pollClosePollResponse200,
        202: OcsModel.pollClosePollResponse202,
        400: OcsModel.pollClosePollResponse400,
        403: OcsModel.pollClosePollResponse403,
        404: OcsModel.pollClosePollResponse404,
      },
      detail: {
        tags: ['poll'],
        summary: 'Close a poll',
        operationId: 'poll-close-poll',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/poll/:token/:pollId/export/:format',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.pollExportPollParams,
      headers: OcsModel.pollExportPollHeaders,
      response: {
        200: t.Void(),
        400: OcsModel.pollExportPollResponse400,
        403: OcsModel.pollExportPollResponse403,
        404: OcsModel.pollExportPollResponse404,
      },
      detail: {
        tags: ['poll'],
        summary: 'Export poll results as a spreadsheet',
        operationId: 'poll-export-poll',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/presets/room', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.presetGetPresetsParams,
    headers: OcsModel.presetGetPresetsHeaders,
    response: {
      200: OcsModel.presetGetPresetsResponse200,
      401: OcsModel.presetGetPresetsResponse401,
    },
    detail: {
      tags: ['preset'],
      summary: 'Get the list of available presets',
      description:
        'Required capability: `conversation-presets`\nPresets come with 2 special presets: `forced` and `default`: - The default contains the before "presets" state by default, but administration can set different default values, which will then be preselected, but can still be changed by users. - If a parameter is listed in forced, the value will always be used, independent of the user selection or the value from the preset. So order of applying is: "default" preset > selected preset > user selection > "forced" preset',
      operationId: 'preset-get-presets',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/publicshareauth',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.publicShareAuthCreateRoomParams,
      headers: OcsModel.publicShareAuthCreateRoomHeaders,
      body: OcsModel.publicShareAuthCreateRoomBody,
      response: {
        201: OcsModel.publicShareAuthCreateRoomResponse201,
        404: OcsModel.publicShareAuthCreateRoomResponse404,
      },
      detail: {
        tags: ['files_integration'],
        summary: 'Creates a new room for video verification (requesting the password of a share)',
        description:
          'The new room is a public room associated with a "share:password" object with the ID of the share token. Unlike normal rooms in which the owner is the user that created the room these are special rooms always created by a guest or user on behalf of a registered user, the sharer, who will be the owner of the room.\nThe share must have "send password by Talk" enabled; an error is returned otherwise.',
        operationId: 'public_share_auth-create-room',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.reactionGetReactionsParams,
      query: OcsModel.reactionGetReactionsQuery,
      headers: OcsModel.reactionGetReactionsHeaders,
      response: {
        200: OcsModel.reactionGetReactionsResponse200,
        404: OcsModel.reactionGetReactionsResponse404,
      },
      detail: {
        tags: ['reaction'],
        summary: 'Get a list of reactions for a message',
        operationId: 'reaction-get-reactions',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.reactionReactParams,
      headers: OcsModel.reactionReactHeaders,
      body: OcsModel.reactionReactBody,
      response: {
        200: OcsModel.reactionReactResponse200,
        201: OcsModel.reactionReactResponse201,
        400: OcsModel.reactionReactResponse400,
        403: OcsModel.reactionReactResponse403,
        404: OcsModel.reactionReactResponse404,
        502: OcsModel.reactionReactResponse502,
      },
      detail: {
        tags: ['reaction'],
        summary: 'Add a reaction to a message',
        operationId: 'reaction-react',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/reaction/:token/:messageId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.reactionDeleteParams,
      query: OcsModel.reactionDeleteQuery,
      headers: OcsModel.reactionDeleteHeaders,
      response: {
        200: OcsModel.reactionDeleteResponse200,
        400: OcsModel.reactionDeleteResponse400,
        403: OcsModel.reactionDeleteResponse403,
        404: OcsModel.reactionDeleteResponse404,
        502: OcsModel.reactionDeleteResponse502,
      },
      detail: {
        tags: ['reaction'],
        summary: 'Delete a reaction from a message',
        operationId: 'reaction-delete',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.recordingStartParams,
      headers: OcsModel.recordingStartHeaders,
      body: OcsModel.recordingStartBody,
      response: {
        200: OcsModel.recordingStartResponse200,
        400: OcsModel.recordingStartResponse400,
        401: OcsModel.recordingStartResponse401,
      },
      detail: {
        tags: ['recording'],
        summary: 'Start the recording',
        description: 'Required capability: `recording-v1`',
        operationId: 'recording-start',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.recordingStopParams,
    headers: OcsModel.recordingStopHeaders,
    response: {
      200: OcsModel.recordingStopResponse200,
      400: OcsModel.recordingStopResponse400,
      401: OcsModel.recordingStopResponse401,
    },
    detail: {
      tags: ['recording'],
      summary: 'Stop the recording',
      description: 'Required capability: `recording-v1`',
      operationId: 'recording-stop',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/notification',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.recordingNotificationDismissParams,
      query: OcsModel.recordingNotificationDismissQuery,
      headers: OcsModel.recordingNotificationDismissHeaders,
      response: {
        200: OcsModel.recordingNotificationDismissResponse200,
        400: OcsModel.recordingNotificationDismissResponse400,
        401: OcsModel.recordingNotificationDismissResponse401,
      },
      detail: {
        tags: ['recording'],
        summary: 'Dismiss the store call recording notification',
        operationId: 'recording-notification-dismiss',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/retry',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.recordingRetryTaskParams,
      headers: OcsModel.recordingRetryTaskHeaders,
      body: OcsModel.recordingRetryTaskBody,
      response: {
        200: OcsModel.recordingRetryTaskResponse200,
        400: OcsModel.recordingRetryTaskResponse400,
        401: OcsModel.recordingRetryTaskResponse401,
      },
      detail: {
        tags: ['recording'],
        summary: 'Retry a failed transcription or summary of a call recording',
        operationId: 'recording-retry-task',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/share-chat',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.recordingShareToChatParams,
      headers: OcsModel.recordingShareToChatHeaders,
      body: OcsModel.recordingShareToChatBody,
      response: {
        200: OcsModel.recordingShareToChatResponse200,
        400: OcsModel.recordingShareToChatResponse400,
        401: OcsModel.recordingShareToChatResponse401,
      },
      detail: {
        tags: ['recording'],
        summary: 'Share the recorded file to the chat',
        operationId: 'recording-share-to-chat',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/room', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.roomGetRoomsParams,
    query: OcsModel.roomGetRoomsQuery,
    headers: OcsModel.roomGetRoomsHeaders,
    response: { 200: OcsModel.roomGetRoomsResponse200, 401: OcsModel.roomGetRoomsResponse401 },
    detail: {
      tags: ['room'],
      summary: 'Get all currently existent rooms which the user has joined',
      operationId: 'room-get-rooms',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/room', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.roomCreateRoomParams,
    headers: OcsModel.roomCreateRoomHeaders,
    body: OcsModel.roomCreateRoomBody,
    response: {
      200: OcsModel.roomCreateRoomResponse200,
      201: OcsModel.roomCreateRoomResponse201,
      202: OcsModel.roomCreateRoomResponse202,
      400: OcsModel.roomCreateRoomResponse400,
      401: OcsModel.roomCreateRoomResponse401,
      403: OcsModel.roomCreateRoomResponse403,
      404: OcsModel.roomCreateRoomResponse404,
    },
    detail: {
      tags: ['room'],
      summary: 'Create a room with a user, a group or a circle',
      description:
        'With the `conversation-creation-all` capability a lot of new options where introduced. Before that only `$roomType`, `$roomName`, `$objectType` and `$objectId` were supported all the time, and `$password` with the `conversation-creation-password` capability In case the `$roomType` is {@see Room::TYPE_ONE_TO_ONE} only the `$invite` or `$participants` parameter is supported.\nThe endpoint can also be used unauthenticated by an external call service by signing the request with its private key via the `x-nextcloud-talk-external-service-jwt` header.',
      operationId: 'room-create-room',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/listed-room', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.roomGetListedRoomsParams,
    query: OcsModel.roomGetListedRoomsQuery,
    headers: OcsModel.roomGetListedRoomsHeaders,
    response: {
      200: OcsModel.roomGetListedRoomsResponse200,
      401: OcsModel.roomGetListedRoomsResponse401,
    },
    detail: {
      tags: ['room'],
      summary: 'Get listed rooms with optional search term',
      operationId: 'room-get-listed-rooms',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/breakout-rooms',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomGetBreakoutRoomsParams,
      headers: OcsModel.roomGetBreakoutRoomsHeaders,
      response: {
        200: OcsModel.roomGetBreakoutRoomsResponse200,
        400: OcsModel.roomGetBreakoutRoomsResponse400,
        401: OcsModel.roomGetBreakoutRoomsResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Get breakout rooms',
        description:
          'All for moderators and in case of "free selection", or the assigned breakout room for other participants',
        operationId: 'room-get-breakout-rooms',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.roomGetSingleRoomParams,
    headers: OcsModel.roomGetSingleRoomHeaders,
    response: {
      200: OcsModel.roomGetSingleRoomResponse200,
      401: OcsModel.roomGetSingleRoomResponse401,
      404: OcsModel.roomGetSingleRoomResponse404,
    },
    detail: {
      tags: ['room'],
      summary: 'Get a room',
      operationId: 'room-get-single-room',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .put('/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.roomRenameRoomParams,
    headers: OcsModel.roomRenameRoomHeaders,
    body: OcsModel.roomRenameRoomBody,
    response: {
      200: OcsModel.roomRenameRoomResponse200,
      400: OcsModel.roomRenameRoomResponse400,
      403: OcsModel.roomRenameRoomResponse403,
      404: OcsModel.roomRenameRoomResponse404,
      502: OcsModel.roomRenameRoomResponse502,
    },
    detail: {
      tags: ['room'],
      summary: 'Rename a room',
      description:
        'The endpoint can also be used unauthenticated by an external call service for its own conversations, by signing the request with its private key via the `x-nextcloud-talk-external-service-jwt` header.',
      operationId: 'room-rename-room',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.roomDeleteRoomParams,
    headers: OcsModel.roomDeleteRoomHeaders,
    response: {
      200: OcsModel.roomDeleteRoomResponse200,
      400: OcsModel.roomDeleteRoomResponse400,
      403: OcsModel.roomDeleteRoomResponse403,
    },
    detail: {
      tags: ['room'],
      summary: 'Delete a room',
      operationId: 'room-delete-room',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/room/note-to-self', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.roomGetNoteToSelfConversationParams,
    headers: OcsModel.roomGetNoteToSelfConversationHeaders,
    response: {
      200: OcsModel.roomGetNoteToSelfConversationResponse200,
      401: OcsModel.roomGetNoteToSelfConversationResponse401,
    },
    detail: {
      tags: ['room'],
      summary: 'Get the "Note to self" conversation for the user',
      description: 'It will be automatically created when it is currently missing',
      operationId: 'room-get-note-to-self-conversation',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/favorite',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomAddToFavoritesParams,
      headers: OcsModel.roomAddToFavoritesHeaders,
      response: {
        200: OcsModel.roomAddToFavoritesResponse200,
        401: OcsModel.roomAddToFavoritesResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Add a room to the favorites',
        operationId: 'room-add-to-favorites',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/favorite',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomRemoveFromFavoritesParams,
      headers: OcsModel.roomRemoveFromFavoritesHeaders,
      response: {
        200: OcsModel.roomRemoveFromFavoritesResponse200,
        401: OcsModel.roomRemoveFromFavoritesResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Remove a room from the favorites',
        operationId: 'room-remove-from-favorites',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/notify',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetNotificationLevelParams,
      headers: OcsModel.roomSetNotificationLevelHeaders,
      body: OcsModel.roomSetNotificationLevelBody,
      response: {
        200: OcsModel.roomSetNotificationLevelResponse200,
        400: OcsModel.roomSetNotificationLevelResponse400,
        401: OcsModel.roomSetNotificationLevelResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Update the notification level for a room',
        operationId: 'room-set-notification-level',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/notify-calls',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetNotificationCallsParams,
      headers: OcsModel.roomSetNotificationCallsHeaders,
      body: OcsModel.roomSetNotificationCallsBody,
      response: {
        200: OcsModel.roomSetNotificationCallsResponse200,
        400: OcsModel.roomSetNotificationCallsResponse400,
        401: OcsModel.roomSetNotificationCallsResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Update call notifications',
        operationId: 'room-set-notification-calls',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/description',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetDescriptionParams,
      headers: OcsModel.roomSetDescriptionHeaders,
      body: OcsModel.roomSetDescriptionBody,
      response: {
        200: OcsModel.roomSetDescriptionResponse200,
        400: OcsModel.roomSetDescriptionResponse400,
        403: OcsModel.roomSetDescriptionResponse403,
        404: OcsModel.roomSetDescriptionResponse404,
        502: OcsModel.roomSetDescriptionResponse502,
      },
      detail: {
        tags: ['room'],
        summary: 'Update the description of a room',
        operationId: 'room-set-description',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/object',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomUnbindRoomFromObjectParams,
      headers: OcsModel.roomUnbindRoomFromObjectHeaders,
      response: {
        200: OcsModel.roomUnbindRoomFromObjectResponse200,
        400: OcsModel.roomUnbindRoomFromObjectResponse400,
      },
      detail: {
        tags: ['room'],
        summary: 'Unbind a room from its object to prevent automatic retention',
        description: 'Required capability: `unbind-conversation`',
        operationId: 'room-unbind-room-from-object',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomGetParticipantsParams,
      query: OcsModel.roomGetParticipantsQuery,
      headers: OcsModel.roomGetParticipantsHeaders,
      response: {
        200: OcsModel.roomGetParticipantsResponse200,
        403: OcsModel.roomGetParticipantsResponse403,
      },
      detail: {
        tags: ['room'],
        summary: 'Get a list of participants for a room',
        operationId: 'room-get-participants',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSyncParticipantsParams,
      headers: OcsModel.roomSyncParticipantsHeaders,
      body: OcsModel.roomSyncParticipantsBody,
      response: {
        200: OcsModel.roomSyncParticipantsResponse200,
        202: OcsModel.roomSyncParticipantsResponse202,
        400: OcsModel.roomSyncParticipantsResponse400,
        401: OcsModel.roomSyncParticipantsResponse401,
        403: OcsModel.roomSyncParticipantsResponse403,
        404: OcsModel.roomSyncParticipantsResponse404,
      },
      detail: {
        tags: ['room'],
        summary: 'Synchronize the participants of a conversation with the given list',
        description:
          'Only available for the external call service. Participants missing from the list are removed (except owners), participants new in the list are added.',
        operationId: 'room-sync-participants',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomAddParticipantToRoomParams,
      headers: OcsModel.roomAddParticipantToRoomHeaders,
      body: OcsModel.roomAddParticipantToRoomBody,
      response: {
        200: OcsModel.roomAddParticipantToRoomResponse200,
        400: OcsModel.roomAddParticipantToRoomResponse400,
        401: OcsModel.roomAddParticipantToRoomResponse401,
        403: OcsModel.roomAddParticipantToRoomResponse403,
        404: OcsModel.roomAddParticipantToRoomResponse404,
        501: OcsModel.roomAddParticipantToRoomResponse501,
        502: OcsModel.roomAddParticipantToRoomResponse502,
      },
      detail: {
        tags: ['room'],
        summary: 'Add a participant to a room',
        operationId: 'room-add-participant-to-room',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/breakout-rooms/participants',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomGetBreakoutRoomParticipantsParams,
      query: OcsModel.roomGetBreakoutRoomParticipantsQuery,
      headers: OcsModel.roomGetBreakoutRoomParticipantsHeaders,
      response: {
        200: OcsModel.roomGetBreakoutRoomParticipantsResponse200,
        400: OcsModel.roomGetBreakoutRoomParticipantsResponse400,
        403: OcsModel.roomGetBreakoutRoomParticipantsResponse403,
      },
      detail: {
        tags: ['room'],
        summary: 'Get the breakout room participants for a room',
        operationId: 'room-get-breakout-room-participants',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/self',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomRemoveSelfFromRoomParams,
      headers: OcsModel.roomRemoveSelfFromRoomHeaders,
      response: {
        200: OcsModel.roomRemoveSelfFromRoomResponse200,
        400: OcsModel.roomRemoveSelfFromRoomResponse400,
        401: OcsModel.roomRemoveSelfFromRoomResponse401,
        403: OcsModel.roomRemoveSelfFromRoomResponse403,
        404: OcsModel.roomRemoveSelfFromRoomResponse404,
        502: OcsModel.roomRemoveSelfFromRoomResponse502,
      },
      detail: {
        tags: ['room'],
        summary: 'Remove the current user from a room',
        operationId: 'room-remove-self-from-room',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomRemoveAttendeeFromRoomParams,
      query: OcsModel.roomRemoveAttendeeFromRoomQuery,
      headers: OcsModel.roomRemoveAttendeeFromRoomHeaders,
      response: {
        200: OcsModel.roomRemoveAttendeeFromRoomResponse200,
        400: OcsModel.roomRemoveAttendeeFromRoomResponse400,
        403: OcsModel.roomRemoveAttendeeFromRoomResponse403,
        404: OcsModel.roomRemoveAttendeeFromRoomResponse404,
        502: OcsModel.roomRemoveAttendeeFromRoomResponse502,
      },
      detail: {
        tags: ['room'],
        summary: 'Remove an attendee from a room',
        operationId: 'room-remove-attendee-from-room',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/public',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomMakePublicParams,
      headers: OcsModel.roomMakePublicHeaders,
      body: OcsModel.roomMakePublicBody,
      response: {
        200: OcsModel.roomMakePublicResponse200,
        400: OcsModel.roomMakePublicResponse400,
        401: OcsModel.roomMakePublicResponse401,
        403: OcsModel.roomMakePublicResponse403,
      },
      detail: {
        tags: ['room'],
        summary: 'Allowed guests to join conversation',
        description:
          'Required capability: `conversation-creation-password` for `string $password` parameter',
        operationId: 'room-make-public',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/public',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomMakePrivateParams,
      headers: OcsModel.roomMakePrivateHeaders,
      response: {
        200: OcsModel.roomMakePrivateResponse200,
        400: OcsModel.roomMakePrivateResponse400,
        401: OcsModel.roomMakePrivateResponse401,
        403: OcsModel.roomMakePrivateResponse403,
      },
      detail: {
        tags: ['room'],
        summary: 'Disallowed guests to join conversation',
        operationId: 'room-make-private',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/read-only',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetReadOnlyParams,
      headers: OcsModel.roomSetReadOnlyHeaders,
      body: OcsModel.roomSetReadOnlyBody,
      response: {
        200: OcsModel.roomSetReadOnlyResponse200,
        400: OcsModel.roomSetReadOnlyResponse400,
        401: OcsModel.roomSetReadOnlyResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Set read-only state of a room',
        operationId: 'room-set-read-only',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/listable',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetListableParams,
      headers: OcsModel.roomSetListableHeaders,
      body: OcsModel.roomSetListableBody,
      response: {
        200: OcsModel.roomSetListableResponse200,
        400: OcsModel.roomSetListableResponse400,
        401: OcsModel.roomSetListableResponse401,
        403: OcsModel.roomSetListableResponse403,
      },
      detail: {
        tags: ['room'],
        summary: 'Make a room listable',
        operationId: 'room-set-listable',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mention-permissions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetMentionPermissionsParams,
      headers: OcsModel.roomSetMentionPermissionsHeaders,
      body: OcsModel.roomSetMentionPermissionsBody,
      response: {
        200: OcsModel.roomSetMentionPermissionsResponse200,
        400: OcsModel.roomSetMentionPermissionsResponse400,
        401: OcsModel.roomSetMentionPermissionsResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Update the mention permissions for a room',
        operationId: 'room-set-mention-permissions',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/password',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetPasswordParams,
      headers: OcsModel.roomSetPasswordHeaders,
      body: OcsModel.roomSetPasswordBody,
      response: {
        200: OcsModel.roomSetPasswordResponse200,
        400: OcsModel.roomSetPasswordResponse400,
      },
      detail: {
        tags: ['room'],
        summary: 'Set a password for a room',
        operationId: 'room-set-password',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/archive',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomArchiveConversationParams,
      headers: OcsModel.roomArchiveConversationHeaders,
      response: {
        200: OcsModel.roomArchiveConversationResponse200,
        401: OcsModel.roomArchiveConversationResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Archive a conversation',
        description: 'Required capability: `archived-conversations-v2`',
        operationId: 'room-archive-conversation',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/archive',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomUnarchiveConversationParams,
      headers: OcsModel.roomUnarchiveConversationHeaders,
      response: {
        200: OcsModel.roomUnarchiveConversationResponse200,
        401: OcsModel.roomUnarchiveConversationResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Unarchive a conversation',
        description: 'Required capability: `archived-conversations-v2`',
        operationId: 'room-unarchive-conversation',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/preserve',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomPreserveConversationParams,
      headers: OcsModel.roomPreserveConversationHeaders,
      response: {
        200: OcsModel.roomPreserveConversationResponse200,
        401: OcsModel.roomPreserveConversationResponse401,
        403: OcsModel.roomPreserveConversationResponse403,
      },
      detail: {
        tags: ['room'],
        summary: 'Preserve a conversation',
        description:
          'While preserved the conversation can not be deleted, its chat history can not be cleared and the guests (public link) and joinable (listable) settings can not be changed.\nRequired capability: `preserve-conversation`',
        operationId: 'room-preserve-conversation',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/preserve',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomUnpreserveConversationParams,
      headers: OcsModel.roomUnpreserveConversationHeaders,
      response: {
        200: OcsModel.roomUnpreserveConversationResponse200,
        401: OcsModel.roomUnpreserveConversationResponse401,
        403: OcsModel.roomUnpreserveConversationResponse403,
      },
      detail: {
        tags: ['room'],
        summary: 'Stop preserving a conversation',
        description: 'Required capability: `preserve-conversation`',
        operationId: 'room-unpreserve-conversation',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/tags',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomAssignTagsParams,
      headers: OcsModel.roomAssignTagsHeaders,
      body: OcsModel.roomAssignTagsBody,
      response: {
        200: OcsModel.roomAssignTagsResponse200,
        401: OcsModel.roomAssignTagsResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Assign conversation tags',
        description: 'Required capability: `conversation-tags`',
        operationId: 'room-assign-tags',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/important',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomMarkConversationAsImportantParams,
      headers: OcsModel.roomMarkConversationAsImportantHeaders,
      response: {
        200: OcsModel.roomMarkConversationAsImportantResponse200,
        401: OcsModel.roomMarkConversationAsImportantResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Mark a conversation as important (still sending notifications while on DND)',
        description: 'Required capability: `important-conversations`',
        operationId: 'room-mark-conversation-as-important',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/important',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomMarkConversationAsUnimportantParams,
      headers: OcsModel.roomMarkConversationAsUnimportantHeaders,
      response: {
        200: OcsModel.roomMarkConversationAsUnimportantResponse200,
        401: OcsModel.roomMarkConversationAsUnimportantResponse401,
      },
      detail: {
        tags: ['room'],
        summary:
          'Mark a conversation as unimportant (no longer sending notifications while on DND)',
        description: 'Required capability: `important-conversations`',
        operationId: 'room-mark-conversation-as-unimportant',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/sensitive',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomMarkConversationAsSensitiveParams,
      headers: OcsModel.roomMarkConversationAsSensitiveHeaders,
      response: {
        200: OcsModel.roomMarkConversationAsSensitiveResponse200,
        401: OcsModel.roomMarkConversationAsSensitiveResponse401,
      },
      detail: {
        tags: ['room'],
        summary:
          'Mark a conversation as sensitive (no last message is visible / no push preview is shown)',
        description: 'Required capability: `sensitive-conversations`',
        operationId: 'room-mark-conversation-as-sensitive',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/sensitive',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomMarkConversationAsInsensitiveParams,
      headers: OcsModel.roomMarkConversationAsInsensitiveHeaders,
      response: {
        200: OcsModel.roomMarkConversationAsInsensitiveResponse200,
        400: OcsModel.roomMarkConversationAsInsensitiveResponse400,
        401: OcsModel.roomMarkConversationAsInsensitiveResponse401,
      },
      detail: {
        tags: ['room'],
        summary:
          'Mark a conversation as insensitive (last message is visible / push preview is shown)',
        description: 'Required capability: `sensitive-conversations`',
        operationId: 'room-mark-conversation-as-insensitive',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/active',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomJoinRoomParams,
      headers: OcsModel.roomJoinRoomHeaders,
      body: OcsModel.roomJoinRoomBody,
      response: {
        200: OcsModel.roomJoinRoomResponse200,
        400: OcsModel.roomJoinRoomResponse400,
        403: OcsModel.roomJoinRoomResponse403,
        404: OcsModel.roomJoinRoomResponse404,
        409: OcsModel.roomJoinRoomResponse409,
      },
      detail: {
        tags: ['room'],
        summary: 'Join a room',
        operationId: 'room-join-room',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/active',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomLeaveRoomParams,
      headers: OcsModel.roomLeaveRoomHeaders,
      response: { 200: OcsModel.roomLeaveRoomResponse200 },
      detail: {
        tags: ['room'],
        summary: 'Leave a room',
        operationId: 'room-leave-room',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/state',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetSessionStateParams,
      headers: OcsModel.roomSetSessionStateHeaders,
      body: OcsModel.roomSetSessionStateBody,
      response: {
        200: OcsModel.roomSetSessionStateResponse200,
        400: OcsModel.roomSetSessionStateResponse400,
        404: OcsModel.roomSetSessionStateResponse404,
      },
      detail: {
        tags: ['room'],
        summary: 'Set active state for a session',
        operationId: 'room-set-session-state',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/moderators',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomPromoteModeratorParams,
      headers: OcsModel.roomPromoteModeratorHeaders,
      body: OcsModel.roomPromoteModeratorBody,
      response: {
        200: OcsModel.roomPromoteModeratorResponse200,
        400: OcsModel.roomPromoteModeratorResponse400,
        403: OcsModel.roomPromoteModeratorResponse403,
        404: OcsModel.roomPromoteModeratorResponse404,
        502: OcsModel.roomPromoteModeratorResponse502,
      },
      detail: {
        tags: ['room'],
        summary: 'Promote an attendee to moderator or owner',
        description: 'Required capability: `promote-demote-owner` for `int $participantType`',
        operationId: 'room-promote-moderator',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/moderators',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomDemoteModeratorParams,
      query: OcsModel.roomDemoteModeratorQuery,
      headers: OcsModel.roomDemoteModeratorHeaders,
      response: {
        200: OcsModel.roomDemoteModeratorResponse200,
        400: OcsModel.roomDemoteModeratorResponse400,
        403: OcsModel.roomDemoteModeratorResponse403,
        404: OcsModel.roomDemoteModeratorResponse404,
        502: OcsModel.roomDemoteModeratorResponse502,
      },
      detail: {
        tags: ['room'],
        summary: 'Demote an attendee from moderator or owner',
        description: 'Required capability: `promote-demote-owner` for `int $participantType`',
        operationId: 'room-demote-moderator',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/permissions/:mode',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetPermissionsParams,
      headers: OcsModel.roomSetPermissionsHeaders,
      body: OcsModel.roomSetPermissionsBody,
      response: {
        200: OcsModel.roomSetPermissionsResponse200,
        400: OcsModel.roomSetPermissionsResponse400,
      },
      detail: {
        tags: ['room'],
        summary: 'Update the permissions of a room',
        operationId: 'room-set-permissions',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees/permissions',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetAttendeePermissionsParams,
      headers: OcsModel.roomSetAttendeePermissionsHeaders,
      body: OcsModel.roomSetAttendeePermissionsBody,
      response: {
        200: OcsModel.roomSetAttendeePermissionsResponse200,
        400: OcsModel.roomSetAttendeePermissionsResponse400,
        403: OcsModel.roomSetAttendeePermissionsResponse403,
        404: OcsModel.roomSetAttendeePermissionsResponse404,
      },
      detail: {
        tags: ['room'],
        summary: 'Update the permissions of an attendee',
        operationId: 'room-set-attendee-permissions',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/attendees/permissions/all',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetAllAttendeesPermissionsParams,
      headers: OcsModel.roomSetAllAttendeesPermissionsHeaders,
      body: OcsModel.roomSetAllAttendeesPermissionsBody,
      response: {
        200: OcsModel.roomSetAllAttendeesPermissionsResponse200,
        400: OcsModel.roomSetAllAttendeesPermissionsResponse400,
      },
      detail: {
        tags: ['room'],
        summary: 'Update the permissions of all attendees',
        operationId: 'room-set-all-attendees-permissions',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/webinar/lobby',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetLobbyParams,
      headers: OcsModel.roomSetLobbyHeaders,
      body: OcsModel.roomSetLobbyBody,
      response: {
        200: OcsModel.roomSetLobbyResponse200,
        400: OcsModel.roomSetLobbyResponse400,
        401: OcsModel.roomSetLobbyResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Update the lobby state for a room',
        operationId: 'room-set-lobby',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/webinar/sip',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetsipEnabledParams,
      headers: OcsModel.roomSetsipEnabledHeaders,
      body: OcsModel.roomSetsipEnabledBody,
      response: {
        200: OcsModel.roomSetsipEnabledResponse200,
        400: OcsModel.roomSetsipEnabledResponse400,
        401: OcsModel.roomSetsipEnabledResponse401,
        403: OcsModel.roomSetsipEnabledResponse403,
        412: OcsModel.roomSetsipEnabledResponse412,
      },
      detail: {
        tags: ['room'],
        summary: 'Update SIP enabled state',
        operationId: 'room-setsip-enabled',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/recording-consent',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetRecordingConsentParams,
      headers: OcsModel.roomSetRecordingConsentHeaders,
      body: OcsModel.roomSetRecordingConsentBody,
      response: {
        200: OcsModel.roomSetRecordingConsentResponse200,
        400: OcsModel.roomSetRecordingConsentResponse400,
        401: OcsModel.roomSetRecordingConsentResponse401,
        412: OcsModel.roomSetRecordingConsentResponse412,
      },
      detail: {
        tags: ['room'],
        summary: 'Set recording consent requirement for this conversation',
        operationId: 'room-set-recording-consent',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/participants/resend-invitations',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomResendInvitationsParams,
      headers: OcsModel.roomResendInvitationsHeaders,
      body: OcsModel.roomResendInvitationsBody,
      response: {
        200: OcsModel.roomResendInvitationsResponse200,
        401: OcsModel.roomResendInvitationsResponse401,
        404: OcsModel.roomResendInvitationsResponse404,
      },
      detail: {
        tags: ['room'],
        summary: 'Resend invitations',
        operationId: 'room-resend-invitations',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/message-expiration',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomSetMessageExpirationParams,
      headers: OcsModel.roomSetMessageExpirationHeaders,
      body: OcsModel.roomSetMessageExpirationBody,
      response: {
        200: OcsModel.roomSetMessageExpirationResponse200,
        400: OcsModel.roomSetMessageExpirationResponse400,
      },
      detail: {
        tags: ['room'],
        summary: 'Update message expiration time',
        operationId: 'room-set-message-expiration',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/import-emails',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomImportEmailsAsParticipantsParams,
      headers: OcsModel.roomImportEmailsAsParticipantsHeaders,
      body: OcsModel.roomImportEmailsAsParticipantsBody,
      response: {
        200: OcsModel.roomImportEmailsAsParticipantsResponse200,
        400: OcsModel.roomImportEmailsAsParticipantsResponse400,
        401: OcsModel.roomImportEmailsAsParticipantsResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Import a list of email attendees',
        description:
          'Content format is comma separated values: - Header line is required and must match `"email","name"` or `"email"` - One entry per line (e.g. `"John Doe","john@example.tld"`)\nRequired capability: `email-csv-import`',
        operationId: 'room-import-emails-as-participants',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/capabilities',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomGetCapabilitiesParams,
      headers: OcsModel.roomGetCapabilitiesHeaders,
      response: { 200: OcsModel.roomGetCapabilitiesResponse200 },
      detail: {
        tags: ['room'],
        summary: 'Get capabilities for a room',
        description:
          'See "Capability handling in federated conversations" in https://github.com/nextcloud/spreed/issues/10680 to learn which capabilities should be considered from the local server or from the remote server.',
        operationId: 'room-get-capabilities',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/meeting',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomScheduleMeetingParams,
      headers: OcsModel.roomScheduleMeetingHeaders,
      body: OcsModel.roomScheduleMeetingBody,
      response: {
        200: OcsModel.roomScheduleMeetingResponse200,
        400: OcsModel.roomScheduleMeetingResponse400,
        401: OcsModel.roomScheduleMeetingResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Schedule a meeting for a conversation',
        description: 'Required capability: `schedule-meeting`',
        operationId: 'room-schedule-meeting',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mute',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomMuteConversationParams,
      headers: OcsModel.roomMuteConversationHeaders,
      body: OcsModel.roomMuteConversationBody,
      response: {
        200: OcsModel.roomMuteConversationResponse200,
        400: OcsModel.roomMuteConversationResponse400,
        401: OcsModel.roomMuteConversationResponse401,
      },
      detail: {
        tags: ['room'],
        summary:
          'Mute chat notifications in a conversation until a specific time. Does not alter notification settings for the attendee.',
        description: 'Required capability: `mute-conversations`',
        operationId: 'room-mute-conversation',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/mute', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.roomUnmuteConversationParams,
    headers: OcsModel.roomUnmuteConversationHeaders,
    response: {
      200: OcsModel.roomUnmuteConversationResponse200,
      401: OcsModel.roomUnmuteConversationResponse401,
    },
    detail: {
      tags: ['room'],
      summary:
        'Unmute chat notifications in a conversation, when they were muted before. Does not alter notification settings for the attendee.',
      description: 'Required capability: `mute-conversations`',
      operationId: 'room-unmute-conversation',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/settings/user',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.settingsSetUserSettingParams,
      headers: OcsModel.settingsSetUserSettingHeaders,
      body: OcsModel.settingsSetUserSettingBody,
      response: {
        200: OcsModel.settingsSetUserSettingResponse200,
        400: OcsModel.settingsSetUserSettingResponse400,
        401: OcsModel.settingsSetUserSettingResponse401,
      },
      detail: {
        tags: ['settings'],
        summary: 'Update user setting',
        operationId: 'settings-set-user-setting',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/settings',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.signalingGetSettingsParams,
      query: OcsModel.signalingGetSettingsQuery,
      headers: OcsModel.signalingGetSettingsHeaders,
      response: {
        200: OcsModel.signalingGetSettingsResponse200,
        401: OcsModel.signalingGetSettingsResponse401,
        404: OcsModel.signalingGetSettingsResponse404,
      },
      detail: {
        tags: ['internal_signaling', 'external_signaling'],
        summary: 'Get the signaling settings',
        operationId: 'signaling-get-settings',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/:token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.signalingPullMessagesParams,
    headers: OcsModel.signalingPullMessagesHeaders,
    response: {
      200: OcsModel.signalingPullMessagesResponse200,
      400: OcsModel.signalingPullMessagesResponse400,
      404: OcsModel.signalingPullMessagesResponse404,
      409: OcsModel.signalingPullMessagesResponse409,
    },
    detail: {
      tags: ['internal_signaling'],
      summary: 'Get signaling messages',
      operationId: 'signaling-pull-messages',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/:token',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.signalingSendMessagesParams,
      headers: OcsModel.signalingSendMessagesHeaders,
      body: OcsModel.signalingSendMessagesBody,
      response: {
        200: OcsModel.signalingSendMessagesResponse200,
        400: OcsModel.signalingSendMessagesResponse400,
      },
      detail: {
        tags: ['internal_signaling'],
        summary: 'Send signaling messages',
        operationId: 'signaling-send-messages',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/spreed/temp-user-avatar', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.tempAvatarPostAvatarHeaders,
    response: {
      200: OcsModel.tempAvatarPostAvatarResponse200,
      400: OcsModel.tempAvatarPostAvatarResponse400,
      401: OcsModel.tempAvatarPostAvatarResponse401,
    },
    detail: {
      tags: ['user_avatar'],
      summary: 'Upload your avatar as a user',
      operationId: 'temp_avatar-post-avatar',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/spreed/temp-user-avatar', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OcsModel.tempAvatarDeleteAvatarHeaders,
    response: {
      200: OcsModel.tempAvatarDeleteAvatarResponse200,
      400: OcsModel.tempAvatarDeleteAvatarResponse400,
      401: OcsModel.tempAvatarDeleteAvatarResponse401,
    },
    detail: {
      tags: ['user_avatar'],
      summary: 'Delete your avatar as a user',
      operationId: 'temp_avatar-delete-avatar',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/recent',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.threadGetRecentActiveThreadsParams,
      query: OcsModel.threadGetRecentActiveThreadsQuery,
      headers: OcsModel.threadGetRecentActiveThreadsHeaders,
      response: { 200: OcsModel.threadGetRecentActiveThreadsResponse200 },
      detail: {
        tags: ['thread'],
        summary: 'Get recent active threads in a conversation',
        description: 'Required capability: `threads`',
        operationId: 'thread-get-recent-active-threads',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/subscribed-threads',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.threadGetSubscribedThreadsParams,
      query: OcsModel.threadGetSubscribedThreadsQuery,
      headers: OcsModel.threadGetSubscribedThreadsHeaders,
      response: {
        200: OcsModel.threadGetSubscribedThreadsResponse200,
        401: OcsModel.threadGetSubscribedThreadsResponse401,
      },
      detail: {
        tags: ['thread'],
        summary: 'Get subscribed threads for a user',
        description: 'Required capability: `threads`',
        operationId: 'thread-get-subscribed-threads',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:messageId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.threadGetThreadParams,
      headers: OcsModel.threadGetThreadHeaders,
      response: {
        200: OcsModel.threadGetThreadResponse200,
        404: OcsModel.threadGetThreadResponse404,
      },
      detail: {
        tags: ['thread'],
        summary: 'Get thread info of a single thread',
        description: 'Required capability: `threads`',
        operationId: 'thread-get-thread',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:messageId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.threadRenameThreadParams,
      headers: OcsModel.threadRenameThreadHeaders,
      body: OcsModel.threadRenameThreadBody,
      response: {
        200: OcsModel.threadRenameThreadResponse200,
        400: OcsModel.threadRenameThreadResponse400,
        403: OcsModel.threadRenameThreadResponse403,
        404: OcsModel.threadRenameThreadResponse404,
      },
      detail: {
        tags: ['thread'],
        summary: 'Rename a thread',
        description: 'Required capability: `threads`',
        operationId: 'thread-rename-thread',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/chat/:token/threads/:messageId/notify',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.threadSetNotificationLevelParams,
      headers: OcsModel.threadSetNotificationLevelHeaders,
      body: OcsModel.threadSetNotificationLevelBody,
      response: {
        200: OcsModel.threadSetNotificationLevelResponse200,
        400: OcsModel.threadSetNotificationLevelResponse400,
        404: OcsModel.threadSetNotificationLevelResponse404,
      },
      detail: {
        tags: ['thread'],
        summary: 'Set notification level for a specific thread',
        description: 'Required capability: `threads`',
        operationId: 'thread-set-notification-level',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/new/user-avatar/:size',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarGetUserProxyAvatarWithoutRoomParams,
      query: OcsModel.avatarGetUserProxyAvatarWithoutRoomQuery,
      headers: OcsModel.avatarGetUserProxyAvatarWithoutRoomHeaders,
      response: { 200: t.Void(), 401: OcsModel.avatarGetUserProxyAvatarWithoutRoomResponse401 },
      detail: {
        tags: ['avatar'],
        summary:
          'Get the avatar of a cloudId user when inviting users while creating a conversation',
        operationId: 'avatar-get-user-proxy-avatar-without-room',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/new/user-avatar/:size/dark',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarGetUserProxyAvatarDarkWithoutRoomParams,
      query: OcsModel.avatarGetUserProxyAvatarDarkWithoutRoomQuery,
      headers: OcsModel.avatarGetUserProxyAvatarDarkWithoutRoomHeaders,
      response: { 200: t.Void(), 401: OcsModel.avatarGetUserProxyAvatarDarkWithoutRoomResponse401 },
      detail: {
        tags: ['avatar'],
        summary:
          'Get the dark mode avatar of a cloudId user when inviting users while creating a conversation',
        operationId: 'avatar-get-user-proxy-avatar-dark-without-room',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/:token/user-avatar/:size',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarGetUserProxyAvatarParams,
      query: OcsModel.avatarGetUserProxyAvatarQuery,
      headers: OcsModel.avatarGetUserProxyAvatarHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['avatar'],
        summary: 'Get the avatar of a cloudId user',
        operationId: 'avatar-get-user-proxy-avatar',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/proxy/:token/user-avatar/:size/dark',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.avatarGetUserProxyAvatarDarkParams,
      query: OcsModel.avatarGetUserProxyAvatarDarkQuery,
      headers: OcsModel.avatarGetUserProxyAvatarDarkHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['avatar'],
        summary: 'Get the dark mode avatar of a cloudId user',
        operationId: 'avatar-get-user-proxy-avatar-dark',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.federationAcceptShareParams,
      headers: OcsModel.federationAcceptShareHeaders,
      response: {
        200: OcsModel.federationAcceptShareResponse200,
        400: OcsModel.federationAcceptShareResponse400,
        401: OcsModel.federationAcceptShareResponse401,
        404: OcsModel.federationAcceptShareResponse404,
        410: OcsModel.federationAcceptShareResponse410,
      },
      detail: {
        tags: ['federation'],
        summary: 'Accept a federation invites',
        description: '🚧 Draft: Still work in progress',
        operationId: 'federation-accept-share',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.federationRejectShareParams,
      headers: OcsModel.federationRejectShareHeaders,
      response: {
        200: OcsModel.federationRejectShareResponse200,
        400: OcsModel.federationRejectShareResponse400,
        401: OcsModel.federationRejectShareResponse401,
        404: OcsModel.federationRejectShareResponse404,
      },
      detail: {
        tags: ['federation'],
        summary: 'Decline a federation invites',
        description: '🚧 Draft: Still work in progress',
        operationId: 'federation-reject-share',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/federation/invitation',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.federationGetSharesParams,
      headers: OcsModel.federationGetSharesHeaders,
      response: {
        200: OcsModel.federationGetSharesResponse200,
        401: OcsModel.federationGetSharesResponse401,
      },
      detail: {
        tags: ['federation'],
        summary: 'Get a list of federation invites',
        description: '🚧 Draft: Still work in progress',
        operationId: 'federation-get-shares',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/federation/active',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomJoinFederatedRoomParams,
      headers: OcsModel.roomJoinFederatedRoomHeaders,
      body: OcsModel.roomJoinFederatedRoomBody,
      response: {
        200: OcsModel.roomJoinFederatedRoomResponse200,
        404: OcsModel.roomJoinFederatedRoomResponse404,
      },
      detail: {
        tags: ['room'],
        summary: 'Join room on the host server using the session id of the federated user',
        description: 'The session id can be null only for requests from Talk < 20.',
        operationId: 'room-join-federated-room',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/federation/active',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomLeaveFederatedRoomParams,
      query: OcsModel.roomLeaveFederatedRoomQuery,
      headers: OcsModel.roomLeaveFederatedRoomHeaders,
      response: {
        200: OcsModel.roomLeaveFederatedRoomResponse200,
        404: OcsModel.roomLeaveFederatedRoomResponse404,
      },
      detail: {
        tags: ['room'],
        summary: 'Leave room on the host server using the session id of the federated user',
        operationId: 'room-leave-federated-room',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/message',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.botSendMessageParams,
      headers: OcsModel.botSendMessageHeaders,
      body: OcsModel.botSendMessageBody,
      response: {
        201: OcsModel.botSendMessageResponse201,
        400: OcsModel.botSendMessageResponse400,
        401: OcsModel.botSendMessageResponse401,
        413: OcsModel.botSendMessageResponse413,
      },
      detail: {
        tags: ['bot'],
        summary: 'Sends a new chat message to the given room',
        description:
          'The author and timestamp are automatically set to the current user/guest and time.',
        operationId: 'bot-send-message',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/reaction/:messageId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.botReactParams,
      headers: OcsModel.botReactHeaders,
      body: OcsModel.botReactBody,
      response: {
        200: OcsModel.botReactResponse200,
        201: OcsModel.botReactResponse201,
        400: OcsModel.botReactResponse400,
        401: OcsModel.botReactResponse401,
        404: OcsModel.botReactResponse404,
      },
      detail: {
        tags: ['bot'],
        summary: 'Adds a reaction to a chat message',
        operationId: 'bot-react',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/:token/reaction/:messageId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.botDeleteReactionParams,
      query: OcsModel.botDeleteReactionQuery,
      headers: OcsModel.botDeleteReactionHeaders,
      response: {
        200: OcsModel.botDeleteReactionResponse200,
        400: OcsModel.botDeleteReactionResponse400,
        401: OcsModel.botDeleteReactionResponse401,
        404: OcsModel.botDeleteReactionResponse404,
      },
      detail: {
        tags: ['bot'],
        summary: 'Deletes a reaction from a chat message',
        operationId: 'bot-delete-reaction',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/bot/ask-features',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.botGetBotFeaturesParams,
      headers: OcsModel.botGetBotFeaturesHeaders,
      body: OcsModel.botGetBotFeaturesBody,
      response: {
        200: OcsModel.botGetBotFeaturesResponse200,
        400: OcsModel.botGetBotFeaturesResponse400,
        401: OcsModel.botGetBotFeaturesResponse401,
      },
      detail: {
        tags: ['bot'],
        summary: 'Get the features that are enabled for the requesting bot',
        description:
          'Allows bots to check which features an administrator has enabled for them, without requiring administrator credentials. The request is signed with the shared bot secret like all other bot requests: the signature is computed over the random seed and the conversation token sent in the request body, which is used to look the bot up. Keeping the token in the signed body binds the request to the conversation, so the signature headers on their own cannot be replayed.\nRequired capability: `bot-features-api`',
        operationId: 'bot-get-bot-features',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/bot/admin', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.botAdminListBotsParams,
    headers: OcsModel.botAdminListBotsHeaders,
    response: {
      200: OcsModel.botAdminListBotsResponse200,
      401: OcsModel.botAdminListBotsResponse401,
      403: OcsModel.botAdminListBotsResponse403,
    },
    detail: {
      tags: ['settings'],
      summary: 'List admin bots',
      description: 'This endpoint requires admin access',
      operationId: 'bot-admin-list-bots',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/certificate/expiration',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.certificateGetCertificateExpirationParams,
      query: OcsModel.certificateGetCertificateExpirationQuery,
      headers: OcsModel.certificateGetCertificateExpirationHeaders,
      response: {
        200: OcsModel.certificateGetCertificateExpirationResponse200,
        400: OcsModel.certificateGetCertificateExpirationResponse400,
        401: OcsModel.certificateGetCertificateExpirationResponse401,
        403: OcsModel.certificateGetCertificateExpirationResponse403,
      },
      detail: {
        tags: ['settings'],
        summary:
          'Get the certificate expiration for a configured TURN, STUN, signaling or recording server',
        description: 'This endpoint requires admin access',
        operationId: 'certificate-get-certificate-expiration',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/hostedsignalingserver/requesttrial',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.hostedSignalingServerRequestTrialParams,
      headers: OcsModel.hostedSignalingServerRequestTrialHeaders,
      body: OcsModel.hostedSignalingServerRequestTrialBody,
      response: {
        200: OcsModel.hostedSignalingServerRequestTrialResponse200,
        400: OcsModel.hostedSignalingServerRequestTrialResponse400,
        401: OcsModel.hostedSignalingServerRequestTrialResponse401,
        403: OcsModel.hostedSignalingServerRequestTrialResponse403,
        500: OcsModel.hostedSignalingServerRequestTrialResponse500,
      },
      detail: {
        tags: ['hosted_signaling_server'],
        summary: 'Request a trial account',
        description: 'This endpoint requires admin access',
        operationId: 'hosted_signaling_server-request-trial',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/hostedsignalingserver/delete',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.hostedSignalingServerDeleteAccountParams,
      headers: OcsModel.hostedSignalingServerDeleteAccountHeaders,
      response: {
        204: t.Void(),
        400: OcsModel.hostedSignalingServerDeleteAccountResponse400,
        401: OcsModel.hostedSignalingServerDeleteAccountResponse401,
        403: OcsModel.hostedSignalingServerDeleteAccountResponse403,
        500: OcsModel.hostedSignalingServerDeleteAccountResponse500,
      },
      detail: {
        tags: ['hosted_signaling_server'],
        summary: 'Delete the account',
        description: 'This endpoint requires admin access',
        operationId: 'hosted_signaling_server-delete-account',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAdminListHomeserversParams,
      headers: OcsModel.matrixAdminListHomeserversHeaders,
      response: {
        200: OcsModel.matrixAdminListHomeserversResponse200,
        401: OcsModel.matrixAdminListHomeserversResponse401,
        403: OcsModel.matrixAdminListHomeserversResponse403,
      },
      detail: {
        tags: ['matrix_admin'],
        summary: 'List configured homeservers',
        description: 'This endpoint requires admin access',
        operationId: 'matrix_admin-list-homeservers',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAdminAddHomeserverParams,
      headers: OcsModel.matrixAdminAddHomeserverHeaders,
      body: OcsModel.matrixAdminAddHomeserverBody,
      response: {
        201: OcsModel.matrixAdminAddHomeserverResponse201,
        400: OcsModel.matrixAdminAddHomeserverResponse400,
        401: OcsModel.matrixAdminAddHomeserverResponse401,
        403: OcsModel.matrixAdminAddHomeserverResponse403,
        502: OcsModel.matrixAdminAddHomeserverResponse502,
      },
      detail: {
        tags: ['matrix_admin'],
        summary: 'Add a homeserver (resolves .well-known and validates /versions)',
        description: 'This endpoint requires admin access',
        operationId: 'matrix_admin-add-homeserver',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .put(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAdminUpdateHomeserverParams,
      headers: OcsModel.matrixAdminUpdateHomeserverHeaders,
      body: OcsModel.matrixAdminUpdateHomeserverBody,
      response: {
        200: OcsModel.matrixAdminUpdateHomeserverResponse200,
        401: OcsModel.matrixAdminUpdateHomeserverResponse401,
        403: OcsModel.matrixAdminUpdateHomeserverResponse403,
        404: OcsModel.matrixAdminUpdateHomeserverResponse404,
        502: OcsModel.matrixAdminUpdateHomeserverResponse502,
      },
      detail: {
        tags: ['matrix_admin'],
        summary: 'Update a homeserver',
        description: 'This endpoint requires admin access',
        operationId: 'matrix_admin-update-homeserver',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAdminRemoveHomeserverParams,
      headers: OcsModel.matrixAdminRemoveHomeserverHeaders,
      response: {
        200: OcsModel.matrixAdminRemoveHomeserverResponse200,
        400: OcsModel.matrixAdminRemoveHomeserverResponse400,
        401: OcsModel.matrixAdminRemoveHomeserverResponse401,
        403: OcsModel.matrixAdminRemoveHomeserverResponse403,
        404: OcsModel.matrixAdminRemoveHomeserverResponse404,
      },
      detail: {
        tags: ['matrix_admin'],
        summary: 'Remove a homeserver',
        description: 'This endpoint requires admin access',
        operationId: 'matrix_admin-remove-homeserver',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/matrix/admin/homeserver/:id/test',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.matrixAdminTestHomeserverParams,
      headers: OcsModel.matrixAdminTestHomeserverHeaders,
      response: {
        200: OcsModel.matrixAdminTestHomeserverResponse200,
        401: OcsModel.matrixAdminTestHomeserverResponse401,
        403: OcsModel.matrixAdminTestHomeserverResponse403,
        404: OcsModel.matrixAdminTestHomeserverResponse404,
        502: OcsModel.matrixAdminTestHomeserverResponse502,
      },
      detail: {
        tags: ['matrix_admin'],
        summary: 'Test the connection to a homeserver (re-fetches /versions)',
        description: 'This endpoint requires admin access',
        operationId: 'matrix_admin-test-homeserver',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get('/ocs/v2.php/apps/spreed/api/:apiVersion/bridge/version', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matterbridgeSettingsGetMatterbridgeVersionParams,
    headers: OcsModel.matterbridgeSettingsGetMatterbridgeVersionHeaders,
    response: {
      200: OcsModel.matterbridgeSettingsGetMatterbridgeVersionResponse200,
      400: OcsModel.matterbridgeSettingsGetMatterbridgeVersionResponse400,
      401: OcsModel.matterbridgeSettingsGetMatterbridgeVersionResponse401,
      403: OcsModel.matterbridgeSettingsGetMatterbridgeVersionResponse403,
    },
    detail: {
      tags: ['matterbridge'],
      summary: 'Get Matterbridge version',
      description: 'This endpoint requires admin access',
      operationId: 'matterbridge_settings-get-matterbridge-version',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .delete('/ocs/v2.php/apps/spreed/api/:apiVersion/bridge', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.matterbridgeSettingsStopAllBridgesParams,
    headers: OcsModel.matterbridgeSettingsStopAllBridgesHeaders,
    response: {
      200: OcsModel.matterbridgeSettingsStopAllBridgesResponse200,
      401: OcsModel.matterbridgeSettingsStopAllBridgesResponse401,
      403: OcsModel.matterbridgeSettingsStopAllBridgesResponse403,
      406: OcsModel.matterbridgeSettingsStopAllBridgesResponse406,
    },
    detail: {
      tags: ['matterbridge'],
      summary: 'Stop all bridges',
      description: 'This endpoint requires admin access',
      operationId: 'matterbridge_settings-stop-all-bridges',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/welcome/:serverId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.recordingGetWelcomeMessageParams,
      headers: OcsModel.recordingGetWelcomeMessageHeaders,
      response: {
        200: OcsModel.recordingGetWelcomeMessageResponse200,
        401: OcsModel.recordingGetWelcomeMessageResponse401,
        403: OcsModel.recordingGetWelcomeMessageResponse403,
        404: OcsModel.recordingGetWelcomeMessageResponse404,
        500: OcsModel.recordingGetWelcomeMessageResponse500,
      },
      detail: {
        tags: ['settings'],
        summary: 'Get the welcome message of a recording server',
        description: 'This endpoint requires admin access',
        operationId: 'recording-get-welcome-message',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/settings/sip', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: OcsModel.settingsSetsipSettingsParams,
    headers: OcsModel.settingsSetsipSettingsHeaders,
    body: OcsModel.settingsSetsipSettingsBody,
    response: {
      200: OcsModel.settingsSetsipSettingsResponse200,
      401: OcsModel.settingsSetsipSettingsResponse401,
      403: OcsModel.settingsSetsipSettingsResponse403,
    },
    detail: {
      tags: ['settings'],
      summary: 'Update SIP bridge settings',
      description: 'This endpoint requires admin access',
      operationId: 'settings-setsip-settings',
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/welcome/:serverId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.signalingGetWelcomeMessageParams,
      headers: OcsModel.signalingGetWelcomeMessageHeaders,
      response: {
        200: OcsModel.signalingGetWelcomeMessageResponse200,
        401: OcsModel.signalingGetWelcomeMessageResponse401,
        403: OcsModel.signalingGetWelcomeMessageResponse403,
        404: OcsModel.signalingGetWelcomeMessageResponse404,
        500: OcsModel.signalingGetWelcomeMessageResponse500,
      },
      detail: {
        tags: ['settings'],
        summary: 'Get the welcome message from a signaling server',
        description:
          'Only available for logged-in users because guests can not use the apps right now.\nThis endpoint requires admin access',
        operationId: 'signaling-get-welcome-message',
        security: [{ bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/recording/backend', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.recordingBackendParams,
    headers: OcsModel.recordingBackendHeaders,
    response: {
      200: OcsModel.recordingBackendResponse200,
      400: OcsModel.recordingBackendResponse400,
      403: OcsModel.recordingBackendResponse403,
      404: OcsModel.recordingBackendResponse404,
    },
    detail: {
      tags: ['recording'],
      summary: 'Update the recording status as a backend',
      operationId: 'recording-backend',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/request-upload',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.recordingRequestUploadParams,
      headers: OcsModel.recordingRequestUploadHeaders,
      body: OcsModel.recordingRequestUploadBody,
      response: {
        200: OcsModel.recordingRequestUploadResponse200,
        400: OcsModel.recordingRequestUploadResponse400,
        401: OcsModel.recordingRequestUploadResponse401,
      },
      detail: {
        tags: ['recording'],
        summary: 'Request a temporary upload share for a recording',
        description:
          'Creates a password-protected public link share with create-only permissions on the per-room recording folder, so the recording backend can upload a large recording via the chunked public WebDAV API.\nChunked uploading works the same way as it does for clients, documented in https://docs.nextcloud.com/server/latest/developer_manual/client_apis/WebDAV/chunking.html#chunked-upload-v2\n- Base URL: `public.php/dav/uploads/$SHARETOKEN` - HTTP user: share token - HTTP password: share password\nAfter the upload and assembling is finished call the `/api/{apiVersion}/recording/{token}/store` endpoint {@see self::store()} and provide the file name, to trigger the notification for the moderator.\nRequired capability: `recording-chunked-upload`',
        operationId: 'recording-request-upload',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/recording/:token/store',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.recordingStoreParams,
      headers: OcsModel.recordingStoreHeaders,
      body: OcsModel.recordingStoreBody,
      response: {
        200: OcsModel.recordingStoreResponse200,
        400: OcsModel.recordingStoreResponse400,
        401: OcsModel.recordingStoreResponse401,
      },
      detail: {
        tags: ['recording'],
        summary: 'Store the recording',
        description:
          'When a `fileName` is provided the recording is expected to have been uploaded already through a share requested with {@see self::requestUpload()}, and only the post-processing is run. Otherwise the recording is read from the multipart `file` upload.\nRequired capability: `recording-v1`',
        operationId: 'recording-store',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .get(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/pin/:pin',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomVerifyDialInPinDeprecatedParams,
      headers: OcsModel.roomVerifyDialInPinDeprecatedHeaders,
      response: {
        200: OcsModel.roomVerifyDialInPinDeprecatedResponse200,
        401: OcsModel.roomVerifyDialInPinDeprecatedResponse401,
        404: OcsModel.roomVerifyDialInPinDeprecatedResponse404,
        501: OcsModel.roomVerifyDialInPinDeprecatedResponse501,
      },
      detail: {
        tags: ['room'],
        summary: 'Verify a dial-in PIN (SIP bridge)',
        operationId: 'room-verify-dial-in-pin-deprecated',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/verify-dialin',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomVerifyDialInPinParams,
      headers: OcsModel.roomVerifyDialInPinHeaders,
      body: OcsModel.roomVerifyDialInPinBody,
      response: {
        200: OcsModel.roomVerifyDialInPinResponse200,
        401: OcsModel.roomVerifyDialInPinResponse401,
        404: OcsModel.roomVerifyDialInPinResponse404,
        501: OcsModel.roomVerifyDialInPinResponse501,
      },
      detail: {
        tags: ['room'],
        summary: 'Verify a dial-in PIN (SIP bridge)',
        operationId: 'room-verify-dial-in-pin',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/direct-dial-in',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomDirectDialInParams,
      headers: OcsModel.roomDirectDialInHeaders,
      body: OcsModel.roomDirectDialInBody,
      response: {
        200: OcsModel.roomDirectDialInResponse200,
        401: OcsModel.roomDirectDialInResponse401,
        404: OcsModel.roomDirectDialInResponse404,
        500: OcsModel.roomDirectDialInResponse500,
        501: OcsModel.roomDirectDialInResponse501,
      },
      detail: {
        tags: ['room'],
        summary: 'Direct dial-in (SIP bridge)',
        description: 'Required capability: `sip-direct-dialin`',
        operationId: 'room-direct-dial-in',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/verify-dialout',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomVerifyDialOutNumberParams,
      headers: OcsModel.roomVerifyDialOutNumberHeaders,
      body: OcsModel.roomVerifyDialOutNumberBody,
      response: {
        200: OcsModel.roomVerifyDialOutNumberResponse200,
        400: OcsModel.roomVerifyDialOutNumberResponse400,
        401: OcsModel.roomVerifyDialOutNumberResponse401,
        404: OcsModel.roomVerifyDialOutNumberResponse404,
        501: OcsModel.roomVerifyDialOutNumberResponse501,
      },
      detail: {
        tags: ['room'],
        summary: 'Verify a dial-out number (SIP bridge)',
        operationId: 'room-verify-dial-out-number',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/open-dial-in',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomCreateGuestByDialInParams,
      headers: OcsModel.roomCreateGuestByDialInHeaders,
      response: {
        200: OcsModel.roomCreateGuestByDialInResponse200,
        400: OcsModel.roomCreateGuestByDialInResponse400,
        401: OcsModel.roomCreateGuestByDialInResponse401,
      },
      detail: {
        tags: ['room'],
        summary: 'Create a guest by their dial-in',
        operationId: 'room-create-guest-by-dial-in',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .delete(
    '/ocs/v2.php/apps/spreed/api/:apiVersion/room/:token/rejected-dialout',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: OcsModel.roomRejectedDialOutRequestParams,
      query: OcsModel.roomRejectedDialOutRequestQuery,
      headers: OcsModel.roomRejectedDialOutRequestHeaders,
      response: {
        200: OcsModel.roomRejectedDialOutRequestResponse200,
        400: OcsModel.roomRejectedDialOutRequestResponse400,
        401: OcsModel.roomRejectedDialOutRequestResponse401,
        404: OcsModel.roomRejectedDialOutRequestResponse404,
        501: OcsModel.roomRejectedDialOutRequestResponse501,
      },
      detail: {
        tags: ['room'],
        summary: 'Reset call ID of a dial-out participant when the SIP gateway rejected it',
        operationId: 'room-rejected-dial-out-request',
        security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      },
    },
  )
  .post('/ocs/v2.php/apps/spreed/api/:apiVersion/signaling/backend', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: OcsModel.signalingBackendParams,
    headers: OcsModel.signalingBackendHeaders,
    response: { 200: OcsModel.signalingBackendResponse200 },
    detail: {
      tags: ['signaling'],
      summary: 'Backend API to query information required for standalone signaling servers',
      description:
        'See sections "Backend validation" in https://nextcloud-spreed-signaling.readthedocs.io/en/latest/standalone-signaling-api-v1/#backend-requests',
      operationId: 'signaling-backend',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
