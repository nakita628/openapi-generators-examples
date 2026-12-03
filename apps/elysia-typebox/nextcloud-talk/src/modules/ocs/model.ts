import { t, type UnwrapSchema } from 'elysia'
import {
  BanSchema,
  BotSchema,
  BotFeaturesSchema,
  BotWithDetailsSchema,
  CallPeerSchema,
  CapabilitiesSchema,
  ChatMentionSuggestionSchema,
  ChatMessageSchema,
  ChatMessageWithParentSchema,
  ChatReminderSchema,
  ChatReminderUpcomingSchema,
  ConversationPresetSchema,
  ConversationTagSchema,
  DashboardEventSchema,
  FederationInviteSchema,
  InvitationListSchema,
  LiveTranscriptionLanguageSchema,
  MatrixAccountSchema,
  MatrixDirectoryRoomSchema,
  MatrixDirectoryUserSchema,
  MatrixHomeserverSchema,
  MatrixLinkHomeserverSchema,
  MatrixVerificationSchema,
  MatterbridgeConfigFieldsSchema,
  MatterbridgeProcessStateSchema,
  MatterbridgeWithProcessStateSchema,
  OCSMetaSchema,
  ParticipantSchema,
  PollSchema,
  PollDraftSchema,
  ReactionSchema,
  RoomSchema,
  RoomWithInvalidInvitationsSchema,
  ScheduledMessageSchema,
  SignalingSessionSchema,
  SignalingSettingsSchema,
  ThreadInfoSchema,
} from '../../components/schemas'

export const OcsModel = {
  avatarGetAvatarParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  avatarGetAvatarQuery: t.Object({ darkTheme: t.Optional(t.Boolean({ default: false })) }),
  avatarGetAvatarHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  avatarUploadAvatarParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  avatarUploadAvatarHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  avatarUploadAvatarResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  avatarUploadAvatarResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  avatarDeleteAvatarParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  avatarDeleteAvatarHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  avatarDeleteAvatarResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  avatarEmojiAvatarParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  avatarEmojiAvatarHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  avatarEmojiAvatarBody: t.Object({
    emoji: t.String({ description: 'Emoji' }),
    color: t.Optional(t.Union([t.String({ description: 'Color of the emoji' }), t.Null()])),
  }),
  avatarEmojiAvatarResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  avatarEmojiAvatarResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  avatarGetAvatarDarkParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  avatarGetAvatarDarkHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  avatarGetMatrixUserAvatarParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  avatarGetMatrixUserAvatarQuery: t.Object({
    mxid: t.String(),
    darkTheme: t.Optional(t.Boolean({ default: false })),
  }),
  avatarGetMatrixUserAvatarHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  avatarGetMatrixUserAvatarResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  banListBansParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  banListBansHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  banListBansResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(BanSchema) }),
  }),
  banBanActorParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  banBanActorHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  banBanActorBody: t.Object({
    actorType: t.UnionEnum(['users', 'guests', 'emails', 'ip'], {
      description: 'Type of actor to ban, or `ip` when banning a clients remote address',
      default: undefined,
    }),
    actorId: t.String({ description: 'Actor ID or the IP address or range in case of type `ip`' }),
    internalNote: t.Optional(
      t.String({ description: 'Optional internal note (max. 4000 characters)', default: '' }),
    ),
  }),
  banBanActorResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: BanSchema }) }),
  banBanActorResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['bannedActor', 'internalNote', 'moderator', 'self', 'room'], {
          default: undefined,
        }),
      }),
    }),
  }),
  banUnbanActorParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    banId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  banUnbanActorHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  banUnbanActorResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  botListBotsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  botListBotsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  botListBotsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(BotSchema) }),
  }),
  botListBotsResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  botEnableBotParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    botId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  botEnableBotHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  botEnableBotResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Union([BotSchema, t.Null()]) }),
  }),
  botEnableBotResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Union([BotSchema, t.Null()]) }),
  }),
  botEnableBotResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  botEnableBotResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  botDisableBotParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    botId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  botDisableBotHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  botDisableBotResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Union([BotSchema, t.Null()]) }),
  }),
  botDisableBotResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  botDisableBotResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  breakoutRoomConfigureBreakoutRoomsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomConfigureBreakoutRoomsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  breakoutRoomConfigureBreakoutRoomsBody: t.Object({
    mode: t.UnionEnum([0, 1, 2, 3], {
      description: 'Mode of the breakout rooms',
      default: undefined,
    }),
    amount: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 20,
      description:
        'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
    }),
    attendeeMap: t.Optional(
      t.String({ description: 'Mapping of the attendees to breakout rooms', default: '[]' }),
    ),
  }),
  breakoutRoomConfigureBreakoutRoomsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RoomSchema) }),
  }),
  breakoutRoomConfigureBreakoutRoomsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomConfigureBreakoutRoomsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  breakoutRoomRemoveBreakoutRoomsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomRemoveBreakoutRoomsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  breakoutRoomRemoveBreakoutRoomsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  breakoutRoomRemoveBreakoutRoomsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  breakoutRoomBroadcastChatMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomBroadcastChatMessageHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  breakoutRoomBroadcastChatMessageBody: t.Object({
    message: t.String({ description: 'Message to broadcast' }),
  }),
  breakoutRoomBroadcastChatMessageResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RoomSchema) }),
  }),
  breakoutRoomBroadcastChatMessageResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomBroadcastChatMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  breakoutRoomBroadcastChatMessageResponse413: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomApplyAttendeeMapParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomApplyAttendeeMapHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  breakoutRoomApplyAttendeeMapBody: t.Object({
    attendeeMap: t.String({
      description: 'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
    }),
  }),
  breakoutRoomApplyAttendeeMapResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RoomSchema) }),
  }),
  breakoutRoomApplyAttendeeMapResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomApplyAttendeeMapResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  breakoutRoomRequestAssistanceParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomRequestAssistanceHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  breakoutRoomRequestAssistanceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  breakoutRoomRequestAssistanceResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomRequestAssistanceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  breakoutRoomResetRequestForAssistanceParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomResetRequestForAssistanceHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  breakoutRoomResetRequestForAssistanceResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  breakoutRoomResetRequestForAssistanceResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomResetRequestForAssistanceResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  breakoutRoomStartBreakoutRoomsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomStartBreakoutRoomsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  breakoutRoomStartBreakoutRoomsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RoomSchema) }),
  }),
  breakoutRoomStartBreakoutRoomsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomStartBreakoutRoomsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  breakoutRoomStopBreakoutRoomsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomStopBreakoutRoomsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  breakoutRoomStopBreakoutRoomsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RoomSchema) }),
  }),
  breakoutRoomStopBreakoutRoomsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomStopBreakoutRoomsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  breakoutRoomSwitchBreakoutRoomParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  breakoutRoomSwitchBreakoutRoomHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  breakoutRoomSwitchBreakoutRoomBody: t.Object({
    target: t.String({ description: 'Target breakout room' }),
  }),
  breakoutRoomSwitchBreakoutRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  breakoutRoomSwitchBreakoutRoomResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  breakoutRoomSwitchBreakoutRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  calendarIntegrationGetDashboardEventsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
  }),
  calendarIntegrationGetDashboardEventsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  calendarIntegrationGetDashboardEventsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(DashboardEventSchema) }),
  }),
  calendarIntegrationGetDashboardEventsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  calendarIntegrationGetMutualEventsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  calendarIntegrationGetMutualEventsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  calendarIntegrationGetMutualEventsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(DashboardEventSchema) }),
  }),
  calendarIntegrationGetMutualEventsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  calendarIntegrationGetMutualEventsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callGetPeersForCallParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callGetPeersForCallHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  callGetPeersForCallResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(CallPeerSchema) }),
  }),
  callUpdateCallFlagsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callUpdateCallFlagsHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  callUpdateCallFlagsBody: t.Object({
    flags: t.Integer({ format: 'int64', minimum: 0, maximum: 15, description: 'New flags' }),
  }),
  callUpdateCallFlagsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callUpdateCallFlagsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callUpdateCallFlagsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callJoinCallParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callJoinCallHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  callJoinCallBody: t.Object({
    flags: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 15,
          description: 'In-Call flags',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    silent: t.Optional(t.Boolean({ description: 'Join the call silently', default: false })),
    recordingConsent: t.Optional(
      t.Boolean({
        description:
          'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
        default: false,
      }),
    ),
    silentFor: t.Optional(
      t.Array(t.String(), {
        description: 'Send no call notification for previous participants',
        default: [],
      }),
    ),
  }),
  callJoinCallResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  callJoinCallResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  callJoinCallResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  callJoinCallResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  callLeaveCallParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callLeaveCallQuery: t.Object({ all: t.Optional(t.Boolean({ default: false })) }),
  callLeaveCallHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  callLeaveCallResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  callLeaveCallResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  callDownloadParticipantsForCallParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callDownloadParticipantsForCallQuery: t.Object({
    format: t.Optional(t.Literal('csv', { default: 'csv' })),
  }),
  callDownloadParticipantsForCallHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  callUpdateFederatedCallFlagsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callUpdateFederatedCallFlagsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  callUpdateFederatedCallFlagsBody: t.Object({
    sessionId: t.String({ description: 'Federated session id to update the flags with' }),
    flags: t.Integer({ format: 'int64', minimum: 0, maximum: 15, description: 'New flags' }),
  }),
  callUpdateFederatedCallFlagsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callUpdateFederatedCallFlagsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callUpdateFederatedCallFlagsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callJoinFederatedCallParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callJoinFederatedCallHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  callJoinFederatedCallBody: t.Object({
    sessionId: t.String({ description: 'Federated session id to join with' }),
    flags: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 15,
          description: 'In-Call flags',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    silent: t.Optional(t.Boolean({ description: 'Join the call silently', default: false })),
    recordingConsent: t.Optional(
      t.Boolean({ description: 'Agreement to be recorded', default: false }),
    ),
  }),
  callJoinFederatedCallResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callJoinFederatedCallResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  callJoinFederatedCallResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callLeaveFederatedCallParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callLeaveFederatedCallQuery: t.Object({ sessionId: t.String() }),
  callLeaveFederatedCallHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  callLeaveFederatedCallResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callLeaveFederatedCallResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callRingAttendeeParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    attendeeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  callRingAttendeeHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  callRingAttendeeResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callRingAttendeeResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  callRingAttendeeResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callSipDialOutParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    attendeeId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  callSipDialOutHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  callSipDialOutResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callSipDialOutResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callSipDialOutResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callSipDialOutResponse501: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.String(), message: t.Optional(t.String()) }),
    }),
  }),
  callNotificationStateParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  callNotificationStateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  callNotificationStateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callNotificationStateResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callNotificationStateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callNotificationStateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  callNotificationStateResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatReceiveMessagesParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatReceiveMessagesQuery: t.Object({
    lookIntoFuture: t
      .Transform(
        t.Union([
          t.Union([t.Literal('0'), t.Literal('1')]),
          t.UnionEnum([0, 1], { default: undefined }),
        ]),
      )
      .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 200, default: 100 })),
    lastKnownMessageId: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
    lastCommonReadId: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
    timeout: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 30, default: 30 })),
    setReadMarker: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 1 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    includeLastKnown: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    noStatusUpdate: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    markNotificationsAsRead: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 1 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    threadId: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
  }),
  chatReceiveMessagesHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatReceiveMessagesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ChatMessageWithParentSchema) }),
  }),
  chatReceiveMessagesResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('thread') }) }),
  }),
  chatSendMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatSendMessageHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatSendMessageBody: t.Object({
    message: t.String({ description: 'the message to send' }),
    actorDisplayName: t.Optional(t.String({ description: 'for guests', default: '' })),
    referenceId: t.Optional(
      t.String({
        description: 'for the message to be able to later identify it again',
        default: '',
      }),
    ),
    replyTo: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Parent id which this message is a reply to',
        default: 0,
      }),
    ),
    replyToToken: t.Optional(
      t.String({ description: 'Parent token to which reply is initiated', default: '' }),
    ),
    silent: t.Optional(
      t.Boolean({
        description: 'If sent silent the chat message will not create any notifications',
        default: false,
      }),
    ),
    threadTitle: t.Optional(
      t.String({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        default: '',
      }),
    ),
    threadId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
        default: 0,
      }),
    ),
  }),
  chatSendMessageResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Union([ChatMessageWithParentSchema, t.Null()]) }),
  }),
  chatSendMessageResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatSendMessageResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatSendMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatSendMessageResponse413: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatSendMessageResponse429: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatSendMessageResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatClearHistoryParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatClearHistoryHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatClearHistoryResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ChatMessageSchema }),
  }),
  chatClearHistoryResponse202: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ChatMessageSchema }),
  }),
  chatClearHistoryResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatClearHistoryResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatGetScheduledMessagesParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatGetScheduledMessagesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatGetScheduledMessagesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ScheduledMessageSchema) }),
  }),
  chatGetScheduledMessagesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatGetScheduledMessagesResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('actor') }) }),
  }),
  chatScheduleMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatScheduleMessageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatScheduleMessageBody: t.Object({
    message: t.String({ description: 'The message to send' }),
    sendAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When to send the scheduled message',
    }),
    replyTo: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Parent id which this scheduled message is a reply to',
        default: 0,
      }),
    ),
    silent: t.Optional(
      t.Boolean({
        description:
          'If sent silent the scheduled message will not create any notifications when sent',
        default: false,
      }),
    ),
    threadTitle: t.Optional(
      t.String({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        default: '',
      }),
    ),
    threadId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Thread id without quoting a specific message (requires `threads` capability)',
        default: 0,
      }),
    ),
  }),
  chatScheduleMessageResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }),
  }),
  chatScheduleMessageResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['message', 'reply-to', 'send-at'], { default: undefined }),
      }),
    }),
  }),
  chatScheduleMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatScheduleMessageResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('reply-to') }) }),
  }),
  chatScheduleMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('actor') }) }),
  }),
  chatScheduleMessageResponse413: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('message') }) }),
  }),
  chatEditScheduledMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.String({ pattern: '^[0-9]+$' }),
  }),
  chatEditScheduledMessageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatEditScheduledMessageBody: t.Object({
    message: t.String({ description: 'The scheduled message to send' }),
    sendAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'When to send the scheduled message',
    }),
    silent: t.Optional(
      t.Boolean({
        description: 'If sent silent the scheduled message will not create any notifications',
        default: false,
      }),
    ),
    threadTitle: t.Optional(
      t.String({
        description: 'The thread title if scheduled message is creating a thread',
        default: '',
      }),
    ),
  }),
  chatEditScheduledMessageResponse202: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ScheduledMessageSchema }),
  }),
  chatEditScheduledMessageResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['message', 'send-at', 'thread-title'], { default: undefined }),
      }),
    }),
  }),
  chatEditScheduledMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatEditScheduledMessageResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['actor', 'message'], { default: undefined }) }),
    }),
  }),
  chatEditScheduledMessageResponse413: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('message') }) }),
  }),
  chatDeleteScheduleMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.String({ pattern: '^[0-9]+$' }),
  }),
  chatDeleteScheduleMessageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatDeleteScheduleMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({}) }),
  }),
  chatDeleteScheduleMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatDeleteScheduleMessageResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['actor', 'message'], { default: undefined }) }),
    }),
  }),
  chatGetObjectsSharedInRoomParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatGetObjectsSharedInRoomQuery: t.Object({
    objectType: t.String(),
    lastKnownMessageId: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 200, default: 100 })),
  }),
  chatGetObjectsSharedInRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatGetObjectsSharedInRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), ChatMessageSchema) }),
  }),
  chatShareObjectToChatParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatShareObjectToChatHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatShareObjectToChatBody: t.Object({
    objectType: t.String({ description: 'Type of the object' }),
    objectId: t.String({ description: 'ID of the object' }),
    metaData: t.Optional(
      t.String({
        description:
          'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
        default: '',
      }),
    ),
    actorDisplayName: t.Optional(t.String({ description: 'Guest name', default: '' })),
    referenceId: t.Optional(t.String({ description: 'Reference ID', default: '' })),
    threadId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
        default: 0,
      }),
    ),
  }),
  chatShareObjectToChatResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Union([ChatMessageWithParentSchema, t.Null()]) }),
  }),
  chatShareObjectToChatResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatShareObjectToChatResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatShareObjectToChatResponse413: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatSummarizeChatParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatSummarizeChatHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatSummarizeChatBody: t.Object({
    fromMessageId: t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Offset from where on the summary should be generated',
    }),
  }),
  chatSummarizeChatResponse201: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        taskId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        nextOffset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    }),
  }),
  chatSummarizeChatResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['ai-no-provider', 'ai-error', 'classified'], { default: undefined }),
      }),
    }),
  }),
  chatGetMessageContextParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatGetMessageContextQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 100, default: 50 })),
    threadId: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
  }),
  chatGetMessageContextHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatGetMessageContextResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ChatMessageWithParentSchema) }),
  }),
  chatGetMessageContextResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('thread') }) }),
  }),
  chatEditMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatEditMessageHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatEditMessageBody: t.Object({ message: t.String({ description: 'the message to send' }) }),
  chatEditMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
  }),
  chatEditMessageResponse202: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
  }),
  chatEditMessageResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatEditMessageResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatEditMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatEditMessageResponse405: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatEditMessageResponse413: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatEditMessageResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatDeleteMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatDeleteMessageHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatDeleteMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
  }),
  chatDeleteMessageResponse202: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }),
  }),
  chatDeleteMessageResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatDeleteMessageResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatDeleteMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatDeleteMessageResponse405: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatDeleteMessageResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatGetReminderParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatGetReminderHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatGetReminderResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ChatReminderSchema }),
  }),
  chatGetReminderResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatGetReminderResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Optional(t.String()) }) }),
  }),
  chatSetReminderParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatSetReminderHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatSetReminderBody: t.Object({
    timestamp: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Timestamp of the reminder',
    }),
  }),
  chatSetReminderResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ChatReminderSchema }),
  }),
  chatSetReminderResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatSetReminderResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Optional(t.String()) }) }),
  }),
  chatDeleteReminderParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatDeleteReminderHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatDeleteReminderResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Optional(t.String()) }) }),
  }),
  chatDeleteReminderResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatDeleteReminderResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Optional(t.String()) }) }),
  }),
  chatGetUpcomingRemindersParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  chatGetUpcomingRemindersHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatGetUpcomingRemindersResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ChatReminderUpcomingSchema) }),
  }),
  chatGetUpcomingRemindersResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatSetReadMarkerParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatSetReadMarkerHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatSetReadMarkerBody: t.Object({
    lastReadMessage: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: -2,
          maximum: 9007199254740991,
          description:
            'ID if the last read message (Optional only with `chat-read-last` capability)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  chatSetReadMarkerResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  chatMarkUnreadParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatMarkUnreadHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatMarkUnreadResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  chatGetObjectsSharedInRoomOverviewParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatGetObjectsSharedInRoomOverviewQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 20, default: 7 })),
  }),
  chatGetObjectsSharedInRoomOverviewHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatGetObjectsSharedInRoomOverviewResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Array(ChatMessageSchema)) }),
  }),
  chatPinMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatPinMessageHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatPinMessageBody: t.Object({
    pinUntil: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Unix timestamp when to unpin the message',
        default: 0,
      }),
    ),
  }),
  chatPinMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Union([ChatMessageWithParentSchema, t.Null()]) }),
  }),
  chatPinMessageResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['message', 'until', 'status'], { default: undefined }),
      }),
    }),
  }),
  chatPinMessageResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['message', 'until', 'status'], { default: undefined }),
      }),
    }),
  }),
  chatUnpinMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatUnpinMessageHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatUnpinMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Union([ChatMessageWithParentSchema, t.Null()]) }),
  }),
  chatUnpinMessageResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('status') }) }),
  }),
  chatUnpinMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('message') }) }),
  }),
  chatHidePinnedMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  chatHidePinnedMessageHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatHidePinnedMessageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatHidePinnedMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatMentionsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatMentionsQuery: t.Object({
    search: t.String(),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 20 })),
    includeStatus: t.Optional(t.Boolean({ default: false })),
  }),
  chatMentionsHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  chatMentionsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ChatMentionSuggestionSchema) }),
  }),
  chatProbeAttachmentFolderParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatProbeAttachmentFolderHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatProbeAttachmentFolderBody: t.Object({
    fileNames: t.Optional(
      t.Array(t.String(), { description: 'Desired filenames to probe', default: [] }),
    ),
    allowUpdate: t.Optional(
      t.Boolean({ description: 'Allow recipients to modify shared files', default: false }),
    ),
  }),
  chatProbeAttachmentFolderResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ folder: t.String(), renames: t.Array(t.Record(t.String(), t.String())) }),
    }),
  }),
  chatProbeAttachmentFolderResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatProbeAttachmentFolderResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatProbeAttachmentFolderResponse501: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatProbeAttachmentFolderResponse507: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatPostAttachmentToRoomParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  chatPostAttachmentToRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  chatPostAttachmentToRoomBody: t.Object({
    filePath: t.String({
      description:
        'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
    }),
    referenceId: t.String({ description: 'Client-generated reference ID for the message' }),
    talkMetaData: t.Optional(
      t.String({
        description: 'JSON-encoded metadata (caption, messageType, silent, …)',
        default: '',
      }),
    ),
    fileName: t.Optional(
      t.String({
        description:
          'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
        default: '',
      }),
    ),
    allowUpdate: t.Optional(
      t.Boolean({ description: 'Allow recipients to modify shared files', default: false }),
    ),
  }),
  chatPostAttachmentToRoomResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ renames: t.Array(t.Record(t.String(), t.String())) }),
    }),
  }),
  chatPostAttachmentToRoomResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatPostAttachmentToRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  chatPostAttachmentToRoomResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatPostAttachmentToRoomResponse422: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatPostAttachmentToRoomResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatPostAttachmentToRoomResponse501: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  chatPostAttachmentToRoomResponse507: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  conversationTagGetTagsParams: t.Object({ apiVersion: t.Literal('v4', { default: 'v4' }) }),
  conversationTagGetTagsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  conversationTagGetTagsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ConversationTagSchema) }),
  }),
  conversationTagGetTagsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagCreateTagParams: t.Object({ apiVersion: t.Literal('v4', { default: 'v4' }) }),
  conversationTagCreateTagHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  conversationTagCreateTagBody: t.Object({ name: t.String({ description: 'Name of the tag' }) }),
  conversationTagCreateTagResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ConversationTagSchema }),
  }),
  conversationTagCreateTagResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['name', 'limit'], { default: undefined }) }),
    }),
  }),
  conversationTagCreateTagResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagUpdateTagParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    tagId: t.String({ pattern: '^\\d+$' }),
  }),
  conversationTagUpdateTagHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  conversationTagUpdateTagBody: t.Object({
    name: t.String({ description: 'New name for the tag' }),
  }),
  conversationTagUpdateTagResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ConversationTagSchema }),
  }),
  conversationTagUpdateTagResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['name', 'type'], { default: undefined }) }),
    }),
  }),
  conversationTagUpdateTagResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagUpdateTagResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagDeleteTagParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    tagId: t.String({ pattern: '^\\d+$' }),
  }),
  conversationTagDeleteTagHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  conversationTagDeleteTagResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagDeleteTagResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('type') }) }),
  }),
  conversationTagDeleteTagResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagDeleteTagResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagReorderTagsParams: t.Object({ apiVersion: t.Literal('v4', { default: 'v4' }) }),
  conversationTagReorderTagsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  conversationTagReorderTagsBody: t.Object({
    orderedIds: t.Array(t.String(), { description: 'Ordered list of tag IDs' }),
  }),
  conversationTagReorderTagsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ConversationTagSchema) }),
  }),
  conversationTagReorderTagsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagUpdateTagCollapsedParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    tagId: t.String({ pattern: '^\\d+$' }),
  }),
  conversationTagUpdateTagCollapsedHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  conversationTagUpdateTagCollapsedBody: t.Object({
    collapsed: t.Boolean({ description: 'Whether the tag should be collapsed' }),
  }),
  conversationTagUpdateTagCollapsedResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ConversationTagSchema }),
  }),
  conversationTagUpdateTagCollapsedResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  conversationTagUpdateTagCollapsedResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  filesIntegrationGetRoomByFileIdParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    fileId: t.String({ pattern: '^.+$' }),
  }),
  filesIntegrationGetRoomByFileIdHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  filesIntegrationGetRoomByFileIdResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ token: t.String() }) }),
  }),
  filesIntegrationGetRoomByFileIdResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  filesIntegrationGetRoomByFileIdResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  filesIntegrationGetRoomByFileIdResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  filesIntegrationGetRoomByShareTokenParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    shareToken: t.String({ pattern: '^.+$' }),
  }),
  filesIntegrationGetRoomByShareTokenHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  filesIntegrationGetRoomByShareTokenResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ token: t.String(), userId: t.String(), userDisplayName: t.String() }),
    }),
  }),
  filesIntegrationGetRoomByShareTokenResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  filesIntegrationGetRoomByShareTokenResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  guestSetDisplayNameParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  guestSetDisplayNameHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  guestSetDisplayNameBody: t.Object({ displayName: t.String({ description: 'New display name' }) }),
  guestSetDisplayNameResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  guestSetDisplayNameResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  guestSetDisplayNameResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  liveTranscriptionEnableParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  liveTranscriptionEnableHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  liveTranscriptionEnableResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  liveTranscriptionEnableResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['app', 'classified', 'in-call'], { default: undefined }),
      }),
    }),
  }),
  liveTranscriptionDisableParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  liveTranscriptionDisableHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  liveTranscriptionDisableResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  liveTranscriptionDisableResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['app', 'in-call'], { default: undefined }) }),
    }),
  }),
  liveTranscriptionGetAvailableLanguagesParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  liveTranscriptionGetAvailableLanguagesHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  liveTranscriptionGetAvailableLanguagesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Record(t.String(), LiveTranscriptionLanguageSchema),
    }),
  }),
  liveTranscriptionGetAvailableLanguagesResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('app') }) }),
  }),
  liveTranscriptionGetAvailableTranslationLanguagesParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  liveTranscriptionGetAvailableTranslationLanguagesHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  liveTranscriptionGetAvailableTranslationLanguagesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        originLanguages: t.Record(t.String(), LiveTranscriptionLanguageSchema),
        targetLanguages: t.Record(t.String(), LiveTranscriptionLanguageSchema),
        defaultTargetLanguageId: t.String(),
      }),
    }),
  }),
  liveTranscriptionGetAvailableTranslationLanguagesResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['app', 'translations'], { default: undefined }) }),
    }),
  }),
  liveTranscriptionSetLanguageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  liveTranscriptionSetLanguageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  liveTranscriptionSetLanguageBody: t.Object({
    languageId: t.String({ description: 'the ID of the language to set' }),
  }),
  liveTranscriptionSetLanguageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  liveTranscriptionSetLanguageResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['app', 'classified'], { default: undefined }) }),
    }),
  }),
  liveTranscriptionSetLanguageResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('app') }) }),
  }),
  liveTranscriptionSetTargetLanguageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  liveTranscriptionSetTargetLanguageHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  liveTranscriptionSetTargetLanguageBody: t.Object({
    targetLanguageId: t.String({ description: 'the ID of the language to set' }),
  }),
  liveTranscriptionSetTargetLanguageResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  liveTranscriptionSetTargetLanguageResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['app', 'classified', 'translations', 'in-call'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixAccountGetAccountParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAccountGetAccountHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAccountGetAccountResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        canLink: t.Boolean(),
        account: t.Union([MatrixAccountSchema, t.Null()]),
        connected: t.Boolean(),
        homeservers: t.Array(MatrixLinkHomeserverSchema),
      }),
    }),
  }),
  matrixAccountGetAccountResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountReloginAccountParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAccountReloginAccountHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAccountReloginAccountBody: t.Object({
    password: t.String({ description: 'Matrix password' }),
  }),
  matrixAccountReloginAccountResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatrixAccountSchema }),
  }),
  matrixAccountReloginAccountResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAccountReloginAccountResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  matrixAccountReloginAccountResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAccountReloginAccountResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAccountReloginAccountResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAccountLinkAccountParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAccountLinkAccountHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAccountLinkAccountBody: t.Object({
    homeserverId: t.String({ description: 'Id of the homeserver' }),
    user: t.String({ description: 'Matrix localpart or full user id' }),
    password: t.String({ description: 'Matrix password' }),
  }),
  matrixAccountLinkAccountResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatrixAccountSchema }),
  }),
  matrixAccountLinkAccountResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAccountLinkAccountResponse401: t.Union([
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }) }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  matrixAccountLinkAccountResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAccountLinkAccountResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAccountUnlinkAccountParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAccountUnlinkAccountHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAccountUnlinkAccountResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountUnlinkAccountResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountUnlinkAccountResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('account') }) }),
  }),
  matrixAccountCheckConnectionParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAccountCheckConnectionHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAccountCheckConnectionResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ account: MatrixAccountSchema, connected: t.Boolean() }),
    }),
  }),
  matrixAccountCheckConnectionResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountCheckConnectionResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('account') }) }),
  }),
  matrixAccountGetVerificationParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAccountGetVerificationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAccountGetVerificationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
  }),
  matrixAccountGetVerificationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountGetVerificationResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['account', 'verification'], { default: undefined }) }),
    }),
  }),
  matrixAccountConfirmVerificationParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  matrixAccountConfirmVerificationHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  matrixAccountConfirmVerificationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
  }),
  matrixAccountConfirmVerificationResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'state', 'matrix'], { default: undefined }),
      }),
    }),
  }),
  matrixAccountConfirmVerificationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountConfirmVerificationResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'state', 'matrix'], { default: undefined }),
      }),
    }),
  }),
  matrixAccountConfirmVerificationResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'state', 'matrix'], { default: undefined }),
      }),
    }),
  }),
  matrixAccountStartVerificationParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  matrixAccountStartVerificationHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  matrixAccountStartVerificationResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatrixVerificationSchema }),
  }),
  matrixAccountStartVerificationResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'keys', 'matrix', 'unavailable'], { default: undefined }),
      }),
    }),
  }),
  matrixAccountStartVerificationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountStartVerificationResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'keys', 'matrix', 'unavailable'], { default: undefined }),
      }),
    }),
  }),
  matrixAccountStartVerificationResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'keys', 'matrix', 'unavailable'], { default: undefined }),
      }),
    }),
  }),
  matrixAccountCancelVerificationParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  matrixAccountCancelVerificationHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  matrixAccountCancelVerificationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountCancelVerificationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountCancelVerificationResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['account', 'matrix'], { default: undefined }) }),
    }),
  }),
  matrixAccountCancelVerificationResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['account', 'matrix'], { default: undefined }) }),
    }),
  }),
  matrixAccountRestoreBackupParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAccountRestoreBackupHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAccountRestoreBackupBody: t.Object({
    recoveryKey: t.String({ description: 'Recovery key as shown by Matrix clients' }),
  }),
  matrixAccountRestoreBackupResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        restored: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
      }),
    }),
  }),
  matrixAccountRestoreBackupResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'backup', 'matrix', 'recovery-key', 'unavailable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixAccountRestoreBackupResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAccountRestoreBackupResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'backup', 'matrix', 'recovery-key', 'unavailable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixAccountRestoreBackupResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'backup', 'matrix', 'recovery-key', 'unavailable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixRoomSearchRoomsParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixRoomSearchRoomsQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 20 })),
    since: t.Optional(t.String({ default: '' })),
  }),
  matrixRoomSearchRoomsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixRoomSearchRoomsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        rooms: t.Array(MatrixDirectoryRoomSchema),
        nextBatch: t.Union([t.String(), t.Null()]),
        total: t.Union([
          t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
          t.Null(),
        ]),
      }),
    }),
  }),
  matrixRoomSearchRoomsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixRoomSearchRoomsResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'ratelimited', 'unreachable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixRoomSearchRoomsResponse429: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'ratelimited', 'unreachable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixRoomSearchRoomsResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'ratelimited', 'unreachable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixRoomSearchUsersParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixRoomSearchUsersQuery: t.Object({
    search: t.Optional(t.String({ default: '' })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 10 })),
  }),
  matrixRoomSearchUsersHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixRoomSearchUsersResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ users: t.Array(MatrixDirectoryUserSchema), limited: t.Boolean() }),
    }),
  }),
  matrixRoomSearchUsersResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixRoomSearchUsersResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'ratelimited', 'unreachable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixRoomSearchUsersResponse429: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'ratelimited', 'unreachable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixRoomSearchUsersResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'ratelimited', 'unreachable'], {
          default: undefined,
        }),
      }),
    }),
  }),
  matrixRoomAcceptInviteParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    id: t.String({ pattern: '^\\d+$' }),
  }),
  matrixRoomAcceptInviteHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixRoomAcceptInviteResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ token: t.Union([t.String(), t.Null()]) }),
    }),
  }),
  matrixRoomAcceptInviteResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixRoomAcceptInviteResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'invitation', 'matrix'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomAcceptInviteResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'invitation', 'matrix'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomDeclineInviteParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    id: t.String({ pattern: '^\\d+$' }),
  }),
  matrixRoomDeclineInviteHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixRoomDeclineInviteResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixRoomDeclineInviteResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixRoomDeclineInviteResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'invitation', 'matrix'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomDeclineInviteResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'invitation', 'matrix'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomCreateRoomParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixRoomCreateRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixRoomCreateRoomBody: t.Object({
    name: t.Optional(
      t.String({ description: 'Name of the room, ignored for direct chats', default: '' }),
    ),
    topic: t.Optional(t.String({ description: 'Topic of the room', default: '' })),
    invites: t.Optional(
      t.Array(t.String(), { description: 'Matrix user ids to invite', default: [] }),
    ),
    direct: t.Optional(
      t.Boolean({ description: 'Create a direct chat with the only invited user', default: false }),
    ),
  }),
  matrixRoomCreateRoomResponse201: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ token: t.Union([t.String(), t.Null()]) }),
    }),
  }),
  matrixRoomCreateRoomResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'invite', 'matrix', 'name'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomCreateRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixRoomCreateRoomResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'invite', 'matrix', 'name'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomCreateRoomResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'invite', 'matrix', 'name'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomJoinRoomParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixRoomJoinRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixRoomJoinRoomBody: t.Object({
    reference: t.String({
      description: 'Room alias like `#room:example.org`, room id or a matrix.to link',
    }),
  }),
  matrixRoomJoinRoomResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ token: t.Union([t.String(), t.Null()]) }),
    }),
  }),
  matrixRoomJoinRoomResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'reference', 'room'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomJoinRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixRoomJoinRoomResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'reference', 'room'], { default: undefined }),
      }),
    }),
  }),
  matrixRoomJoinRoomResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'matrix', 'reference', 'room'], { default: undefined }),
      }),
    }),
  }),
  matterbridgeGetBridgeOfRoomParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  matterbridgeGetBridgeOfRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matterbridgeGetBridgeOfRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }),
  }),
  matterbridgeGetBridgeOfRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matterbridgeEditBridgeOfRoomParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  matterbridgeEditBridgeOfRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matterbridgeEditBridgeOfRoomBody: t.Object({
    enabled: t.Boolean({ description: 'If the bridge should be enabled' }),
    parts: t.Optional(MatterbridgeConfigFieldsSchema),
  }),
  matterbridgeEditBridgeOfRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
  }),
  matterbridgeEditBridgeOfRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matterbridgeEditBridgeOfRoomResponse406: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matterbridgeDeleteBridgeOfRoomParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  matterbridgeDeleteBridgeOfRoomHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  matterbridgeDeleteBridgeOfRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Boolean() }),
  }),
  matterbridgeDeleteBridgeOfRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matterbridgeDeleteBridgeOfRoomResponse406: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matterbridgeGetBridgeProcessStateParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  matterbridgeGetBridgeProcessStateHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  matterbridgeGetBridgeProcessStateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }),
  }),
  matterbridgeGetBridgeProcessStateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  pollCreatePollParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  pollCreatePollHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  pollCreatePollBody: t.Object({
    question: t.String({ description: 'Question of the poll' }),
    options: t.Array(t.String(), { description: 'Options of the poll' }),
    resultMode: t.UnionEnum([0, 1], {
      description: 'Mode how the results will be shown',
      default: undefined,
    }),
    maxVotes: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of maximum votes per voter',
    }),
    draft: t.Optional(
      t.Boolean({
        description:
          'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
        default: false,
      }),
    ),
    threadId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Thread id which this poll should be posted into (also requires `threads` capability)',
        default: 0,
      }),
    ),
  }),
  pollCreatePollResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: PollDraftSchema }),
  }),
  pollCreatePollResponse201: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: PollSchema }) }),
  pollCreatePollResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['draft', 'options', 'poll', 'question', 'room'], {
          default: undefined,
        }),
      }),
    }),
  }),
  pollUpdateDraftPollParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    pollId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  pollUpdateDraftPollHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  pollUpdateDraftPollBody: t.Object({
    question: t.String({ description: 'Question of the poll' }),
    options: t.Array(t.String(), { description: 'Options of the poll' }),
    resultMode: t.UnionEnum([0, 1], {
      description: 'Mode how the results will be shown',
      default: undefined,
    }),
    maxVotes: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Number of maximum votes per voter',
    }),
  }),
  pollUpdateDraftPollResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: PollDraftSchema }),
  }),
  pollUpdateDraftPollResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['draft', 'options', 'poll', 'question', 'room'], {
          default: undefined,
        }),
      }),
    }),
  }),
  pollUpdateDraftPollResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['draft', 'options', 'poll', 'question', 'room'], {
          default: undefined,
        }),
      }),
    }),
  }),
  pollUpdateDraftPollResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['draft', 'options', 'poll', 'question', 'room'], {
          default: undefined,
        }),
      }),
    }),
  }),
  pollGetAllDraftPollsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  pollGetAllDraftPollsHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  pollGetAllDraftPollsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(PollDraftSchema) }),
  }),
  pollGetAllDraftPollsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  pollGetAllDraftPollsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  pollShowPollParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    pollId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  pollShowPollHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  pollShowPollResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: PollSchema }) }),
  pollShowPollResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  pollVotePollParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    pollId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  pollVotePollHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  pollVotePollBody: t.Object({
    optionIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description: 'IDs of the selected options',
        default: [],
      }),
    ),
  }),
  pollVotePollResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: PollSchema }) }),
  pollVotePollResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  pollVotePollResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  pollClosePollParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    pollId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  pollClosePollHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  pollClosePollResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: PollSchema }) }),
  pollClosePollResponse202: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  pollClosePollResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['draft', 'options', 'poll', 'question', 'room'], {
          default: undefined,
        }),
      }),
    }),
  }),
  pollClosePollResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['draft', 'options', 'poll', 'question', 'room'], {
          default: undefined,
        }),
      }),
    }),
  }),
  pollClosePollResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['draft', 'options', 'poll', 'question', 'room'], {
          default: undefined,
        }),
      }),
    }),
  }),
  pollExportPollParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    pollId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    format: t.UnionEnum(['ods', 'csv'], { default: undefined }),
  }),
  pollExportPollHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  pollExportPollResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  pollExportPollResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  pollExportPollResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  presetGetPresetsParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  presetGetPresetsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  presetGetPresetsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ConversationPresetSchema) }),
  }),
  presetGetPresetsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  publicShareAuthCreateRoomParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  publicShareAuthCreateRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  publicShareAuthCreateRoomBody: t.Object({
    shareToken: t.String({ description: 'Token of the file share' }),
  }),
  publicShareAuthCreateRoomResponse201: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ token: t.String(), name: t.String(), displayName: t.String() }),
    }),
  }),
  publicShareAuthCreateRoomResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  reactionGetReactionsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  reactionGetReactionsQuery: t.Object({ reaction: t.Optional(t.Union([t.String(), t.Null()])) }),
  reactionGetReactionsHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  reactionGetReactionsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Array(ReactionSchema)) }),
  }),
  reactionGetReactionsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  reactionReactParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  reactionReactHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  reactionReactBody: t.Object({ reaction: t.String({ description: 'Emoji to add' }) }),
  reactionReactResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Array(ReactionSchema)) }),
  }),
  reactionReactResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Array(ReactionSchema)) }),
  }),
  reactionReactResponse400: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  reactionReactResponse403: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  reactionReactResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  reactionReactResponse502: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  reactionDeleteParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  reactionDeleteQuery: t.Object({ reaction: t.String() }),
  reactionDeleteHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  reactionDeleteResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Array(ReactionSchema)) }),
  }),
  reactionDeleteResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  reactionDeleteResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  reactionDeleteResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  reactionDeleteResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingStartParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  recordingStartHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  recordingStartBody: t.Object({
    status: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Type of the recording',
    }),
  }),
  recordingStartResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingStartResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  recordingStartResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingStopParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  recordingStopHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  recordingStopResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  recordingStopResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  recordingStopResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  recordingNotificationDismissParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  recordingNotificationDismissQuery: t.Object({
    timestamp: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  recordingNotificationDismissHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  recordingNotificationDismissResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingNotificationDismissResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  recordingNotificationDismissResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingRetryTaskParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  recordingRetryTaskHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  recordingRetryTaskBody: t.Object({
    taskId: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'ID of the failed task',
    }),
    timestamp: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Timestamp of the notification to be dismissed',
    }),
  }),
  recordingRetryTaskResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingRetryTaskResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  recordingRetryTaskResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingShareToChatParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  recordingShareToChatHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  recordingShareToChatBody: t.Object({
    fileId: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'ID of the file',
    }),
    timestamp: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Timestamp of the notification to be dismissed',
    }),
  }),
  recordingShareToChatResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingShareToChatResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  recordingShareToChatResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomGetRoomsParams: t.Object({ apiVersion: t.Literal('v4', { default: 'v4' }) }),
  roomGetRoomsQuery: t.Object({
    noStatusUpdate: t.Optional(
      t
        .Transform(
          t.Union([t.Union([t.Literal('0'), t.Literal('1')]), t.UnionEnum([0, 1], { default: 0 })]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    includeStatus: t.Optional(t.Boolean({ default: false })),
    modifiedSince: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
    includeLastMessage: t.Optional(t.Boolean({ default: true })),
  }),
  roomGetRoomsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomGetRoomsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RoomSchema) }),
  }),
  roomGetRoomsResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  roomCreateRoomParams: t.Object({ apiVersion: t.Literal('v4', { default: 'v4' }) }),
  roomCreateRoomHeaders: t.Object({
    'x-nextcloud-talk-external-service-jwt': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomCreateRoomBody: t.Object({
    roomType: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Type of the room' }),
    ),
    invite: t.Optional(
      t.String({
        description:
          'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
        default: '',
        deprecated: true,
      }),
    ),
    roomName: t.Optional(
      t.String({
        description:
          'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        default: '',
      }),
    ),
    source: t.Optional(
      t.String({
        description:
          "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
        default: '',
        deprecated: true,
      }),
    ),
    objectType: t.Optional(
      t.String({
        description: 'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        default: '',
      }),
    ),
    objectId: t.Optional(
      t.String({
        description: 'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        default: '',
      }),
    ),
    password: t.Optional(
      t.String({
        description:
          'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
        default: '',
      }),
    ),
    readOnly: t.Optional(
      t.UnionEnum([0, 1], {
        description:
          'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
        default: undefined,
      }),
    ),
    listable: t.Optional(
      t.UnionEnum([0, 1, 2], {
        description:
          'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
        default: undefined,
      }),
    ),
    messageExpiration: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
        default: 0,
      }),
    ),
    lobbyState: t.Optional(
      t.UnionEnum([0, 1], {
        description:
          'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
        default: undefined,
      }),
    ),
    lobbyTimer: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    sipEnabled: t.Optional(
      t.UnionEnum([0, 1, 2], {
        description:
          'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
        default: undefined,
      }),
    ),
    permissions: t.Optional(
      t.Integer({
        format: 'int64',
        minimum: 0,
        maximum: 511,
        description:
          'Default permissions for participants (only available with `conversation-creation-all` capability)',
      }),
    ),
    recordingConsent: t.Optional(
      t.UnionEnum([0, 1], {
        description:
          'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
        default: undefined,
      }),
    ),
    mentionPermissions: t.Optional(
      t.UnionEnum([0, 1], {
        description:
          'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
        default: undefined,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
        default: '',
      }),
    ),
    emoji: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          description:
            'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    avatarColor: t.Optional(
      t.Union([
        t.String({
          minLength: 1,
          description:
            'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    participants: t.Optional(InvitationListSchema),
    owner: t.Optional(
      t.String({
        description:
          'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
        default: '',
      }),
    ),
    preset: t.Optional(
      t.Union([
        t.String({
          description:
            'Identifier of the preset that was used (only available with `conversation-preset` capability)',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  roomCreateRoomResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  roomCreateRoomResponse201: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  roomCreateRoomResponse202: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }),
  }),
  roomCreateRoomResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(
          [
            'avatar',
            'classified',
            'description',
            'invite',
            'listable',
            'lobby',
            'lobby-timer',
            'mention-permissions',
            'message-expiration',
            'name',
            'object',
            'object-id',
            'object-type',
            'owner',
            'password',
            'permissions',
            'preset',
            'read-only',
            'recording-consent',
            'sip-enabled',
            'type',
          ],
          { default: undefined },
        ),
        message: t.Optional(t.String()),
      }),
    }),
  }),
  roomCreateRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('auth') }) }),
  }),
  roomCreateRoomResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(
          [
            'avatar',
            'classified',
            'description',
            'invite',
            'listable',
            'lobby',
            'lobby-timer',
            'mention-permissions',
            'message-expiration',
            'name',
            'object',
            'object-id',
            'object-type',
            'owner',
            'password',
            'permissions',
            'preset',
            'read-only',
            'recording-consent',
            'sip-enabled',
            'type',
          ],
          { default: undefined },
        ),
        message: t.Optional(t.String()),
      }),
    }),
  }),
  roomCreateRoomResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(
          [
            'avatar',
            'classified',
            'description',
            'invite',
            'listable',
            'lobby',
            'lobby-timer',
            'mention-permissions',
            'message-expiration',
            'name',
            'object',
            'object-id',
            'object-type',
            'owner',
            'password',
            'permissions',
            'preset',
            'read-only',
            'recording-consent',
            'sip-enabled',
            'type',
          ],
          { default: undefined },
        ),
        message: t.Optional(t.String()),
      }),
    }),
  }),
  roomGetListedRoomsParams: t.Object({ apiVersion: t.Literal('v4', { default: 'v4' }) }),
  roomGetListedRoomsQuery: t.Object({ searchTerm: t.Optional(t.String({ default: '' })) }),
  roomGetListedRoomsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomGetListedRoomsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RoomSchema) }),
  }),
  roomGetListedRoomsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomGetBreakoutRoomsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomGetBreakoutRoomsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomGetBreakoutRoomsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(RoomSchema) }),
  }),
  roomGetBreakoutRoomsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  roomGetBreakoutRoomsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomGetSingleRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomGetSingleRoomHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'talk-sipbridge-random': t.Optional(t.String()),
    'talk-sipbridge-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomGetSingleRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomGetSingleRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomGetSingleRoomResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRenameRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomRenameRoomHeaders: t.Object({
    'x-nextcloud-talk-external-service-jwt': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomRenameRoomBody: t.Object({
    roomName: t.String({ description: 'New name' }),
    owner: t.Optional(
      t.String({
        description:
          'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
        default: '',
      }),
    ),
  }),
  roomRenameRoomResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  roomRenameRoomResponse400: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({ error: t.UnionEnum(['event', 'type', 'value'], { default: undefined }) }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomRenameRoomResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomRenameRoomResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomRenameRoomResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomDeleteRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomDeleteRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomDeleteRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomDeleteRoomResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomDeleteRoomResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('preserved') }) }),
  }),
  roomGetNoteToSelfConversationParams: t.Object({ apiVersion: t.Literal('v4', { default: 'v4' }) }),
  roomGetNoteToSelfConversationHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomGetNoteToSelfConversationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomGetNoteToSelfConversationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomAddToFavoritesParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomAddToFavoritesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomAddToFavoritesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomAddToFavoritesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRemoveFromFavoritesParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomRemoveFromFavoritesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomRemoveFromFavoritesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomRemoveFromFavoritesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetNotificationLevelParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetNotificationLevelHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetNotificationLevelBody: t.Object({
    level: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'New level' }),
  }),
  roomSetNotificationLevelResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetNotificationLevelResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('level') }) }),
  }),
  roomSetNotificationLevelResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetNotificationCallsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetNotificationCallsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetNotificationCallsBody: t.Object({
    level: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'New level' }),
  }),
  roomSetNotificationCallsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetNotificationCallsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('level') }) }),
  }),
  roomSetNotificationCallsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetDescriptionParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetDescriptionHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetDescriptionBody: t.Object({
    description: t.String({
      description:
        'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
    }),
  }),
  roomSetDescriptionResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetDescriptionResponse400: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({ error: t.UnionEnum(['event', 'type', 'value'], { default: undefined }) }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomSetDescriptionResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomSetDescriptionResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomSetDescriptionResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomUnbindRoomFromObjectParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomUnbindRoomFromObjectHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomUnbindRoomFromObjectResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomUnbindRoomFromObjectResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('object-type') }) }),
  }),
  roomGetParticipantsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomGetParticipantsQuery: t.Object({ includeStatus: t.Optional(t.Boolean({ default: false })) }),
  roomGetParticipantsHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomGetParticipantsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ParticipantSchema) }),
  }),
  roomGetParticipantsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSyncParticipantsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSyncParticipantsHeaders: t.Object({
    'x-nextcloud-talk-external-service-jwt': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomSyncParticipantsBody: t.Object({
    owner: t.String({
      description: 'User ID of an owner of the conversation that will be used as actor',
    }),
    participants: t.Optional(InvitationListSchema),
  }),
  roomSyncParticipantsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSyncParticipantsResponse202: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomWithInvalidInvitationsSchema }),
  }),
  roomSyncParticipantsResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['owner', 'room', 'room-type'], { default: undefined }),
      }),
    }),
  }),
  roomSyncParticipantsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('auth') }) }),
  }),
  roomSyncParticipantsResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['owner', 'room', 'room-type'], { default: undefined }),
      }),
    }),
  }),
  roomSyncParticipantsResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['owner', 'room', 'room-type'], { default: undefined }),
      }),
    }),
  }),
  roomAddParticipantToRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomAddParticipantToRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomAddParticipantToRoomBody: t.Object({
    newParticipant: t.String({ description: 'New participant' }),
    source: t.Optional(
      t.UnionEnum(['users', 'groups', 'circles', 'emails', 'federated_users', 'phones', 'teams'], {
        description: 'Source of the participant',
        default: 'users',
      }),
    ),
  }),
  roomAddParticipantToRoomResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        type: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    }),
  }),
  roomAddParticipantToRoomResponse400: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            [
              'ban',
              'classified',
              'cloud-id',
              'federation',
              'moderator',
              'new-participant',
              'outgoing',
              'reach-remote',
              'room-type',
              'sip',
              'source',
              'trusted-servers',
            ],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomAddParticipantToRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomAddParticipantToRoomResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomAddParticipantToRoomResponse404: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            [
              'ban',
              'classified',
              'cloud-id',
              'federation',
              'moderator',
              'new-participant',
              'outgoing',
              'reach-remote',
              'room-type',
              'sip',
              'source',
              'trusted-servers',
            ],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomAddParticipantToRoomResponse501: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(
          [
            'ban',
            'classified',
            'cloud-id',
            'federation',
            'moderator',
            'new-participant',
            'outgoing',
            'reach-remote',
            'room-type',
            'sip',
            'source',
            'trusted-servers',
          ],
          { default: undefined },
        ),
      }),
    }),
  }),
  roomAddParticipantToRoomResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomGetBreakoutRoomParticipantsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomGetBreakoutRoomParticipantsQuery: t.Object({
    includeStatus: t.Optional(t.Boolean({ default: false })),
  }),
  roomGetBreakoutRoomParticipantsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomGetBreakoutRoomParticipantsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ParticipantSchema) }),
  }),
  roomGetBreakoutRoomParticipantsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  roomGetBreakoutRoomParticipantsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRemoveSelfFromRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomRemoveSelfFromRoomHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomRemoveSelfFromRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRemoveSelfFromRoomResponse400: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['announcement', 'last-moderator', 'participant'], {
            default: undefined,
          }),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomRemoveSelfFromRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRemoveSelfFromRoomResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomRemoveSelfFromRoomResponse404: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['announcement', 'last-moderator', 'participant'], {
            default: undefined,
          }),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomRemoveSelfFromRoomResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomRemoveAttendeeFromRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomRemoveAttendeeFromRoomQuery: t.Object({
    attendeeId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  roomRemoveAttendeeFromRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomRemoveAttendeeFromRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRemoveAttendeeFromRoomResponse400: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            ['announcement', 'last-moderator', 'owner', 'participant', 'room-type'],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomRemoveAttendeeFromRoomResponse403: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            ['announcement', 'last-moderator', 'owner', 'participant', 'room-type'],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomRemoveAttendeeFromRoomResponse404: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            ['announcement', 'last-moderator', 'owner', 'participant', 'room-type'],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomRemoveAttendeeFromRoomResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomMakePublicParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomMakePublicHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomMakePublicBody: t.Object({
    password: t.Optional(
      t.String({
        description:
          'New password (only available with `conversation-creation-password` capability)',
        default: '',
      }),
    ),
  }),
  roomMakePublicResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  roomMakePublicResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['breakout-room', 'classified', 'type', 'value', 'password'], {
          default: undefined,
        }),
        message: t.Optional(t.String()),
      }),
    }),
  }),
  roomMakePublicResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomMakePublicResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('preserved') }) }),
  }),
  roomMakePrivateParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomMakePrivateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomMakePrivateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomMakePrivateResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['breakout-room', 'classified', 'type', 'value'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomMakePrivateResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomMakePrivateResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('preserved') }) }),
  }),
  roomSetReadOnlyParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetReadOnlyHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetReadOnlyBody: t.Object({
    state: t.UnionEnum([0, 1], { description: 'New read-only state', default: undefined }),
  }),
  roomSetReadOnlyResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetReadOnlyResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['type', 'value'], { default: undefined }) }),
    }),
  }),
  roomSetReadOnlyResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetListableParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetListableHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetListableBody: t.Object({
    scope: t.UnionEnum([0, 1, 2], {
      description: 'Scope where the room is listable',
      default: undefined,
    }),
  }),
  roomSetListableResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetListableResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([
        t.Object({
          error: t.UnionEnum(['breakout-room', 'classified', 'type', 'value'], {
            default: undefined,
          }),
        }),
        t.Object({
          error: t.Literal('forced'),
          forced: t.Optional(t.UnionEnum([0, 1, 2], { default: undefined })),
        }),
      ]),
    }),
  }),
  roomSetListableResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetListableResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('preserved') }) }),
  }),
  roomSetMentionPermissionsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetMentionPermissionsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetMentionPermissionsBody: t.Object({
    mentionPermissions: t.UnionEnum([0, 1], {
      description: 'New mention permissions',
      default: undefined,
    }),
  }),
  roomSetMentionPermissionsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetMentionPermissionsResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([
        t.Object({
          error: t.UnionEnum(['breakout-room', 'type', 'value'], { default: undefined }),
        }),
        t.Object({
          error: t.Literal('forced'),
          forced: t.Optional(t.UnionEnum([0, 1], { default: undefined })),
        }),
      ]),
    }),
  }),
  roomSetMentionPermissionsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetPasswordParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetPasswordHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetPasswordBody: t.Object({ password: t.String({ description: 'New password' }) }),
  roomSetPasswordResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetPasswordResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['breakout-room', 'type', 'value'], { default: undefined }),
        message: t.Optional(t.String()),
      }),
    }),
  }),
  roomArchiveConversationParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomArchiveConversationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomArchiveConversationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomArchiveConversationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomUnarchiveConversationParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomUnarchiveConversationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomUnarchiveConversationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomUnarchiveConversationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomPreserveConversationParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomPreserveConversationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomPreserveConversationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomPreserveConversationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomPreserveConversationResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('permissions') }) }),
  }),
  roomUnpreserveConversationParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomUnpreserveConversationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomUnpreserveConversationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomUnpreserveConversationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomUnpreserveConversationResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('permissions') }) }),
  }),
  roomAssignTagsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomAssignTagsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomAssignTagsBody: t.Object({
    tagIds: t.Optional(
      t.Array(t.String(), {
        description: 'IDs of tags to assign (empty array to unassign all)',
        default: [],
      }),
    ),
  }),
  roomAssignTagsResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  roomAssignTagsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomMarkConversationAsImportantParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomMarkConversationAsImportantHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomMarkConversationAsImportantResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomMarkConversationAsImportantResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomMarkConversationAsUnimportantParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomMarkConversationAsUnimportantHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomMarkConversationAsUnimportantResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomMarkConversationAsUnimportantResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomMarkConversationAsSensitiveParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomMarkConversationAsSensitiveHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomMarkConversationAsSensitiveResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomMarkConversationAsSensitiveResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomMarkConversationAsInsensitiveParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomMarkConversationAsInsensitiveHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomMarkConversationAsInsensitiveResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomMarkConversationAsInsensitiveResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('classified') }) }),
  }),
  roomMarkConversationAsInsensitiveResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomJoinRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomJoinRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomJoinRoomBody: t.Object({
    password: t.Optional(t.String({ description: 'Password of the room', default: '' })),
    force: t.Optional(
      t.Boolean({ description: 'Create a new session if necessary', default: true }),
    ),
  }),
  roomJoinRoomResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  roomJoinRoomResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['field', 'response'], { default: undefined }) }),
    }),
  }),
  roomJoinRoomResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['ban', 'password'], { default: undefined }) }),
    }),
  }),
  roomJoinRoomResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  roomJoinRoomResponse409: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        sessionId: t.String(),
        inCall: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        lastPing: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      }),
    }),
  }),
  roomLeaveRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomLeaveRoomHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomLeaveRoomResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  roomSetSessionStateParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetSessionStateHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetSessionStateBody: t.Object({
    state: t.UnionEnum([0, 1], { description: 'of the room', default: undefined }),
  }),
  roomSetSessionStateResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetSessionStateResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetSessionStateResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomPromoteModeratorParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomPromoteModeratorHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomPromoteModeratorBody: t.Object({
    attendeeId: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'ID of the attendee',
    }),
    participantType: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
        default: 0,
      }),
    ),
  }),
  roomPromoteModeratorResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomPromoteModeratorResponse400: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            [
              'actor-type',
              'last-moderator',
              'moderator',
              'participant',
              'participant-type',
              'room-type',
              'self',
              'type',
            ],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomPromoteModeratorResponse403: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            [
              'actor-type',
              'last-moderator',
              'moderator',
              'participant',
              'participant-type',
              'room-type',
              'self',
              'type',
            ],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomPromoteModeratorResponse404: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            [
              'actor-type',
              'last-moderator',
              'moderator',
              'participant',
              'participant-type',
              'room-type',
              'self',
              'type',
            ],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomPromoteModeratorResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomDemoteModeratorParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomDemoteModeratorQuery: t.Object({
    attendeeId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
    participantType: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 }),
    ),
  }),
  roomDemoteModeratorHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomDemoteModeratorResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomDemoteModeratorResponse400: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            [
              'actor-type',
              'last-moderator',
              'moderator',
              'participant',
              'participant-type',
              'room-type',
              'self',
              'type',
            ],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomDemoteModeratorResponse403: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            [
              'actor-type',
              'last-moderator',
              'moderator',
              'participant',
              'participant-type',
              'room-type',
              'self',
              'type',
            ],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomDemoteModeratorResponse404: t.Union([
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(
            [
              'actor-type',
              'last-moderator',
              'moderator',
              'participant',
              'participant-type',
              'room-type',
              'self',
              'type',
            ],
            { default: undefined },
          ),
        }),
      }),
    }),
    t.Object({
      ocs: t.Object({
        meta: OCSMetaSchema,
        data: t.Object({
          error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
            default: undefined,
          }),
        }),
      }),
    }),
  ]),
  roomDemoteModeratorResponse502: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['account', 'encrypted', 'matrix', 'message', 'permission'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomSetPermissionsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    mode: t.UnionEnum(['call', 'default'], { default: undefined }),
  }),
  roomSetPermissionsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetPermissionsBody: t.Object({
    permissions: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 511,
      description: 'New permissions',
    }),
  }),
  roomSetPermissionsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetPermissionsResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([
        t.Object({
          error: t.UnionEnum(['breakout-room', 'mode', 'type', 'value'], { default: undefined }),
        }),
        t.Object({
          error: t.Literal('forced'),
          forced: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 511 })),
        }),
      ]),
    }),
  }),
  roomSetAttendeePermissionsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetAttendeePermissionsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetAttendeePermissionsBody: t.Object({
    attendeeId: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'ID of the attendee',
    }),
    method: t.UnionEnum(['set', 'remove', 'add'], {
      description: "Method of updating permissions ('set', 'remove', 'add')",
      default: undefined,
    }),
    permissions: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 511,
      description: 'New permissions',
    }),
  }),
  roomSetAttendeePermissionsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ParticipantSchema) }),
  }),
  roomSetAttendeePermissionsResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([
        t.Object({
          error: t.UnionEnum(['participant', 'method', 'moderator', 'room-type', 'type', 'value'], {
            default: undefined,
          }),
        }),
        t.Object({
          error: t.Literal('forced'),
          forced: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 511 })),
        }),
      ]),
    }),
  }),
  roomSetAttendeePermissionsResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([
        t.Object({
          error: t.UnionEnum(['participant', 'method', 'moderator', 'room-type', 'type', 'value'], {
            default: undefined,
          }),
        }),
        t.Object({
          error: t.Literal('forced'),
          forced: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 511 })),
        }),
      ]),
    }),
  }),
  roomSetAttendeePermissionsResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([
        t.Object({
          error: t.UnionEnum(['participant', 'method', 'moderator', 'room-type', 'type', 'value'], {
            default: undefined,
          }),
        }),
        t.Object({
          error: t.Literal('forced'),
          forced: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 511 })),
        }),
      ]),
    }),
  }),
  roomSetAllAttendeesPermissionsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetAllAttendeesPermissionsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomSetAllAttendeesPermissionsBody: t.Object({
    method: t.UnionEnum(['set', 'remove', 'add'], {
      description: "Method of updating permissions ('set', 'remove', 'add')",
      default: undefined,
    }),
    permissions: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 511,
      description: 'New permissions',
    }),
  }),
  roomSetAllAttendeesPermissionsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetAllAttendeesPermissionsResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetLobbyParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetLobbyHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetLobbyBody: t.Object({
    state: t.UnionEnum([0, 1], { description: 'New state', default: undefined }),
    timer: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Timer when the lobby will be removed',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  roomSetLobbyResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }) }),
  roomSetLobbyResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['breakout-room', 'object', 'type', 'value'], { default: undefined }),
      }),
    }),
  }),
  roomSetLobbyResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  roomSetsipEnabledParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetsipEnabledHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetsipEnabledBody: t.Object({
    state: t.UnionEnum([0, 1, 2], { description: 'New state', default: undefined }),
  }),
  roomSetsipEnabledResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetsipEnabledResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([
        t.Object({
          error: t.UnionEnum(['breakout-room', 'classified', 'token', 'type', 'value'], {
            default: undefined,
          }),
        }),
        t.Object({
          error: t.Literal('forced'),
          forced: t.Optional(t.UnionEnum([0, 1, 2], { default: undefined })),
        }),
      ]),
    }),
  }),
  roomSetsipEnabledResponse401: t.Union([
    t.Object({
      ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('config') }) }),
    }),
    t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  ]),
  roomSetsipEnabledResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('config') }) }),
  }),
  roomSetsipEnabledResponse412: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('config') }) }),
  }),
  roomSetRecordingConsentParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetRecordingConsentHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetRecordingConsentBody: t.Object({
    recordingConsent: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
    }),
  }),
  roomSetRecordingConsentResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetRecordingConsentResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['breakout-room', 'call', 'classified', 'value'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomSetRecordingConsentResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetRecordingConsentResponse412: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('config') }) }),
  }),
  roomResendInvitationsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomResendInvitationsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomResendInvitationsBody: t.Object({
    attendeeId: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          minimum: 0,
          maximum: 9007199254740991,
          description: 'ID of the attendee',
        }),
        t.Null(),
      ]),
    ),
  }),
  roomResendInvitationsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomResendInvitationsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomResendInvitationsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomSetMessageExpirationParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomSetMessageExpirationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomSetMessageExpirationBody: t.Object({
    seconds: t.Integer({
      format: 'int64',
      minimum: 0,
      maximum: 9007199254740991,
      description: 'New time',
    }),
  }),
  roomSetMessageExpirationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomSetMessageExpirationResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Union([
        t.Object({
          error: t.UnionEnum(['breakout-room', 'type', 'value'], { default: undefined }),
          forced: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
        }),
        t.Object({
          error: t.Literal('forced'),
          forced: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
        }),
      ]),
    }),
  }),
  roomImportEmailsAsParticipantsParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomImportEmailsAsParticipantsHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomImportEmailsAsParticipantsBody: t.Object({
    testRun: t.Optional(
      t.Boolean({
        description:
          'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
        default: false,
      }),
    ),
  }),
  roomImportEmailsAsParticipantsResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        invites: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
        duplicates: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
        invalid: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
        invalidLines: t.Optional(
          t.Array(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
        ),
        type: t.Optional(t.Integer({ format: 'int64', minimum: -1, maximum: 6 })),
      }),
    }),
  }),
  roomImportEmailsAsParticipantsResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['classified', 'room', 'file', 'header-email', 'header-name', 'rows'], {
          default: undefined,
        }),
        message: t.Optional(t.String()),
        invites: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
        duplicates: t.Optional(
          t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
        ),
        invalid: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
        invalidLines: t.Optional(
          t.Array(t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 })),
        ),
        type: t.Optional(t.Integer({ format: 'int64', minimum: -1, maximum: 6 })),
      }),
    }),
  }),
  roomImportEmailsAsParticipantsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomGetCapabilitiesParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomGetCapabilitiesHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomGetCapabilitiesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Union([CapabilitiesSchema, t.Object({})]) }),
  }),
  roomScheduleMeetingParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomScheduleMeetingHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomScheduleMeetingBody: t.Object({
    calendarUri: t.String({
      description:
        "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
    }),
    start: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp when the meeting starts',
    }),
    attendeeIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
          description:
            'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    end: t.Optional(
      t.Union([
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp when the meeting ends, falls back to 60 minutes after start',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    title: t.Optional(
      t.Union([
        t.String({
          description:
            'Title or summary of the event, falling back to the conversation name if none is given',
          default: null,
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          description:
            'Description of the event, falling back to the conversation description if none is given',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  roomScheduleMeetingResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomScheduleMeetingResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['calendar', 'conversation', 'email', 'end', 'start'], {
          default: undefined,
        }),
      }),
    }),
  }),
  roomScheduleMeetingResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomMuteConversationParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomMuteConversationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomMuteConversationBody: t.Object({
    muteUntil: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Unix timestamp until notifications are muted',
    }),
  }),
  roomMuteConversationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomMuteConversationResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('mute-until') }) }),
  }),
  roomMuteConversationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomUnmuteConversationParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomUnmuteConversationHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  roomUnmuteConversationResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomUnmuteConversationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsSetUserSettingParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  settingsSetUserSettingHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  settingsSetUserSettingBody: t.Object({
    key: t.UnionEnum(
      ['attachment_folder', 'read_status_privacy', 'typing_privacy', 'play_sounds'],
      { description: 'Key to update', default: undefined },
    ),
    value: t.Optional(
      t.Union([
        t.Union([t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })], {
          description: 'New value for the key',
        }),
        t.Null(),
      ]),
    ),
  }),
  settingsSetUserSettingResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsSetUserSettingResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsSetUserSettingResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingGetSettingsParams: t.Object({ apiVersion: t.Literal('v3', { default: 'v3' }) }),
  signalingGetSettingsQuery: t.Object({ token: t.Optional(t.String({ default: '' })) }),
  signalingGetSettingsHeaders: t.Object({
    'talk-recording-random': t.Optional(t.String()),
    'talk-recording-checksum': t.Optional(t.String()),
    'talk-sipbridge-random': t.Optional(t.String()),
    'talk-sipbridge-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  signalingGetSettingsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: SignalingSettingsSchema }),
  }),
  signalingGetSettingsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingGetSettingsResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingPullMessagesParams: t.Object({
    apiVersion: t.Literal('v3', { default: 'v3' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  signalingPullMessagesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  signalingPullMessagesResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Array(
        t.Object({
          type: t.String(),
          data: t.Union([t.Array(SignalingSessionSchema), t.String()]),
        }),
      ),
    }),
  }),
  signalingPullMessagesResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  signalingPullMessagesResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Array(
        t.Object({
          type: t.String(),
          data: t.Union([t.Array(SignalingSessionSchema), t.String()]),
        }),
      ),
    }),
  }),
  signalingPullMessagesResponse409: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Array(
        t.Object({
          type: t.String(),
          data: t.Union([t.Array(SignalingSessionSchema), t.String()]),
        }),
      ),
    }),
  }),
  signalingSendMessagesParams: t.Object({
    apiVersion: t.Literal('v3', { default: 'v3' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  signalingSendMessagesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  signalingSendMessagesBody: t.Object({
    messages: t.String({ description: 'JSON encoded messages' }),
  }),
  signalingSendMessagesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingSendMessagesResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.String() }),
  }),
  tempAvatarPostAvatarHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  tempAvatarPostAvatarResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  tempAvatarPostAvatarResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  tempAvatarPostAvatarResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  tempAvatarDeleteAvatarHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  tempAvatarDeleteAvatarResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  tempAvatarDeleteAvatarResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('avatar') }) }),
  }),
  tempAvatarDeleteAvatarResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  threadGetRecentActiveThreadsParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  threadGetRecentActiveThreadsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 50, default: 50 })),
  }),
  threadGetRecentActiveThreadsHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  threadGetRecentActiveThreadsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ThreadInfoSchema) }),
  }),
  threadGetSubscribedThreadsParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  threadGetSubscribedThreadsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 1, maximum: 100, default: 100 })),
    offset: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, default: 0 }),
    ),
  }),
  threadGetSubscribedThreadsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  threadGetSubscribedThreadsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(ThreadInfoSchema) }),
  }),
  threadGetSubscribedThreadsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  threadGetThreadParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  threadGetThreadHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  threadGetThreadResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ThreadInfoSchema }),
  }),
  threadGetThreadResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['thread', 'status'], { default: undefined }) }),
    }),
  }),
  threadRenameThreadParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  threadRenameThreadHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  threadRenameThreadBody: t.Object({
    threadTitle: t.String({ description: 'New thread title, must not be empty' }),
  }),
  threadRenameThreadResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ThreadInfoSchema }),
  }),
  threadRenameThreadResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('title') }) }),
  }),
  threadRenameThreadResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('permission') }) }),
  }),
  threadRenameThreadResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.Literal('thread') }) }),
  }),
  threadSetNotificationLevelParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  threadSetNotificationLevelHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  threadSetNotificationLevelBody: t.Object({
    level: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'New level' }),
  }),
  threadSetNotificationLevelResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: ThreadInfoSchema }),
  }),
  threadSetNotificationLevelResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['level', 'message', 'status', 'top-most'], { default: undefined }),
      }),
    }),
  }),
  threadSetNotificationLevelResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        error: t.UnionEnum(['level', 'message', 'status', 'top-most'], { default: undefined }),
      }),
    }),
  }),
  avatarGetUserProxyAvatarWithoutRoomParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  avatarGetUserProxyAvatarWithoutRoomQuery: t.Object({
    cloudId: t.String(),
    darkTheme: t.Optional(t.Boolean({ default: false })),
  }),
  avatarGetUserProxyAvatarWithoutRoomHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  avatarGetUserProxyAvatarWithoutRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  avatarGetUserProxyAvatarDarkWithoutRoomParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  avatarGetUserProxyAvatarDarkWithoutRoomQuery: t.Object({ cloudId: t.String() }),
  avatarGetUserProxyAvatarDarkWithoutRoomHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  avatarGetUserProxyAvatarDarkWithoutRoomResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  avatarGetUserProxyAvatarParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  avatarGetUserProxyAvatarQuery: t.Object({
    cloudId: t.String(),
    darkTheme: t.Optional(t.Boolean({ default: false })),
  }),
  avatarGetUserProxyAvatarHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  avatarGetUserProxyAvatarDarkParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    size: t
      .Transform(
        t.Union([
          t.Union([t.Literal('64'), t.Literal('512')]),
          t.UnionEnum([64, 512], { default: undefined }),
        ]),
      )
      .Decode((v): 64 | 512 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  avatarGetUserProxyAvatarDarkQuery: t.Object({ cloudId: t.String() }),
  avatarGetUserProxyAvatarDarkHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  federationAcceptShareParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    id: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  federationAcceptShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  federationAcceptShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  federationAcceptShareResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  federationAcceptShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  federationAcceptShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  federationAcceptShareResponse410: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  federationRejectShareParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    id: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  federationRejectShareHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  federationRejectShareResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  federationRejectShareResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  federationRejectShareResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  federationRejectShareResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  federationGetSharesParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  federationGetSharesHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  federationGetSharesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(FederationInviteSchema) }),
  }),
  federationGetSharesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomJoinFederatedRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomJoinFederatedRoomHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomJoinFederatedRoomBody: t.Object({
    sessionId: t.Optional(
      t.Union([t.String({ description: 'Federated session id to join with' }), t.Null()]),
    ),
  }),
  roomJoinFederatedRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomJoinFederatedRoomResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomLeaveFederatedRoomParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomLeaveFederatedRoomQuery: t.Object({ sessionId: t.String() }),
  roomLeaveFederatedRoomHeaders: t.Object({
    'x-nextcloud-federation': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomLeaveFederatedRoomResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomLeaveFederatedRoomResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botSendMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  botSendMessageHeaders: t.Object({
    'x-nextcloud-talk-bot-random': t.Optional(t.String()),
    'x-nextcloud-talk-bot-signature': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  botSendMessageBody: t.Object({
    message: t.String({ description: 'The message to send' }),
    referenceId: t.Optional(
      t.String({
        description: 'For the message to be able to later identify it again',
        default: '',
      }),
    ),
    replyTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Parent id which this message is a reply to',
        default: 0,
      }),
    ),
    silent: t.Optional(
      t.Boolean({
        description: 'If sent silent the chat message will not create any notifications',
        default: false,
      }),
    ),
    threadTitle: t.Optional(
      t.String({
        description:
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        default: '',
      }),
    ),
    threadId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
        default: 0,
      }),
    ),
  }),
  botSendMessageResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botSendMessageResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botSendMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botSendMessageResponse413: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botReactParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  botReactHeaders: t.Object({
    'x-nextcloud-talk-bot-random': t.Optional(t.String()),
    'x-nextcloud-talk-bot-signature': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  botReactBody: t.Object({ reaction: t.String({ description: 'Reaction to add' }) }),
  botReactResponse200: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  botReactResponse201: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  botReactResponse400: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  botReactResponse401: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  botReactResponse404: t.Object({ ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }) }),
  botDeleteReactionParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    messageId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  botDeleteReactionQuery: t.Object({ reaction: t.String() }),
  botDeleteReactionHeaders: t.Object({
    'x-nextcloud-talk-bot-random': t.Optional(t.String()),
    'x-nextcloud-talk-bot-signature': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  botDeleteReactionResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botDeleteReactionResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botDeleteReactionResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botDeleteReactionResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botGetBotFeaturesParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  botGetBotFeaturesHeaders: t.Object({
    'x-nextcloud-talk-bot-random': t.Optional(t.String()),
    'x-nextcloud-talk-bot-signature': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  botGetBotFeaturesBody: t.Object({ token: t.String({ description: 'Conversation token' }) }),
  botGetBotFeaturesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: BotFeaturesSchema }),
  }),
  botGetBotFeaturesResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botGetBotFeaturesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botAdminListBotsParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  botAdminListBotsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  botAdminListBotsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(BotWithDetailsSchema) }),
  }),
  botAdminListBotsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  botAdminListBotsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  certificateGetCertificateExpirationParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  certificateGetCertificateExpirationQuery: t.Object({ host: t.String() }),
  certificateGetCertificateExpirationHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  certificateGetCertificateExpirationResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        expiration_in_days: t.Union([
          t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          t.Null(),
        ]),
      }),
    }),
  }),
  certificateGetCertificateExpirationResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  certificateGetCertificateExpirationResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  certificateGetCertificateExpirationResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  hostedSignalingServerRequestTrialParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  hostedSignalingServerRequestTrialHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  hostedSignalingServerRequestTrialBody: t.Object({
    url: t.String({ description: 'Server URL' }),
    name: t.String({ description: 'Display name of the user' }),
    email: t.String({ description: 'Email of the user' }),
    language: t.String({ description: 'Language of the user' }),
    country: t.String({ description: 'Country of the user' }),
  }),
  hostedSignalingServerRequestTrialResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Record(t.String(), t.Object({})) }),
  }),
  hostedSignalingServerRequestTrialResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  hostedSignalingServerRequestTrialResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  hostedSignalingServerRequestTrialResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  hostedSignalingServerRequestTrialResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  hostedSignalingServerDeleteAccountParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  hostedSignalingServerDeleteAccountHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  hostedSignalingServerDeleteAccountResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  hostedSignalingServerDeleteAccountResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  hostedSignalingServerDeleteAccountResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  hostedSignalingServerDeleteAccountResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ message: t.String() }) }),
  }),
  matrixAdminListHomeserversParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAdminListHomeserversHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAdminListHomeserversResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Array(MatrixHomeserverSchema) }),
  }),
  matrixAdminListHomeserversResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminListHomeserversResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminAddHomeserverParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  matrixAdminAddHomeserverHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAdminAddHomeserverBody: t.Object({
    serverName: t.String({ description: 'Matrix server name, e.g. example.org' }),
    name: t.Optional(t.String({ description: 'Label shown to users', default: '' })),
    baseUrl: t.Optional(
      t.String({ description: 'Optional client API base URL override', default: '' }),
    ),
  }),
  matrixAdminAddHomeserverResponse201: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }),
  }),
  matrixAdminAddHomeserverResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAdminAddHomeserverResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminAddHomeserverResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminAddHomeserverResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAdminUpdateHomeserverParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    id: t.String({ pattern: '^\\d+$' }),
  }),
  matrixAdminUpdateHomeserverHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAdminUpdateHomeserverBody: t.Object({
    name: t.Optional(t.Union([t.String({ description: 'New label', default: null }), t.Null()])),
    enabled: t.Optional(
      t.Union([
        t.Boolean({ description: 'Whether users may link accounts on it', default: null }),
        t.Null(),
      ]),
    ),
    baseUrl: t.Optional(
      t.Union([t.String({ description: 'New client API base URL', default: null }), t.Null()]),
    ),
  }),
  matrixAdminUpdateHomeserverResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }),
  }),
  matrixAdminUpdateHomeserverResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminUpdateHomeserverResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminUpdateHomeserverResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAdminUpdateHomeserverResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAdminRemoveHomeserverParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    id: t.String({ pattern: '^\\d+$' }),
  }),
  matrixAdminRemoveHomeserverHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAdminRemoveHomeserverResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminRemoveHomeserverResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['accounts', 'homeserver'], { default: undefined }) }),
    }),
  }),
  matrixAdminRemoveHomeserverResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminRemoveHomeserverResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminRemoveHomeserverResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.UnionEnum(['accounts', 'homeserver'], { default: undefined }) }),
    }),
  }),
  matrixAdminTestHomeserverParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    id: t.String({ pattern: '^\\d+$' }),
  }),
  matrixAdminTestHomeserverHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  matrixAdminTestHomeserverResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }),
  }),
  matrixAdminTestHomeserverResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminTestHomeserverResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matrixAdminTestHomeserverResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matrixAdminTestHomeserverResponse502: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matterbridgeSettingsGetMatterbridgeVersionParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  matterbridgeSettingsGetMatterbridgeVersionHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  matterbridgeSettingsGetMatterbridgeVersionResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ version: t.String() }) }),
  }),
  matterbridgeSettingsGetMatterbridgeVersionResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  matterbridgeSettingsGetMatterbridgeVersionResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matterbridgeSettingsGetMatterbridgeVersionResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matterbridgeSettingsStopAllBridgesParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
  }),
  matterbridgeSettingsStopAllBridgesHeaders: t.Object({
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  matterbridgeSettingsStopAllBridgesResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Boolean() }),
  }),
  matterbridgeSettingsStopAllBridgesResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matterbridgeSettingsStopAllBridgesResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  matterbridgeSettingsStopAllBridgesResponse406: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  recordingGetWelcomeMessageParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    serverId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  recordingGetWelcomeMessageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  recordingGetWelcomeMessageResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ version: t.Number({ format: 'double' }) }),
    }),
  }),
  recordingGetWelcomeMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingGetWelcomeMessageResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingGetWelcomeMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingGetWelcomeMessageResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  settingsSetsipSettingsParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  settingsSetsipSettingsHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  settingsSetsipSettingsBody: t.Object({
    sipGroups: t.Optional(t.Array(t.String(), { description: 'New SIP groups', default: [] })),
    dialInInfo: t.Optional(t.String({ description: 'New dial info', default: '' })),
    sharedSecret: t.Optional(t.String({ description: 'New shared secret', default: '' })),
  }),
  settingsSetsipSettingsResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsSetsipSettingsResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  settingsSetsipSettingsResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingGetWelcomeMessageParams: t.Object({
    apiVersion: t.Literal('v3', { default: 'v3' }),
    serverId: t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991 }),
  }),
  signalingGetWelcomeMessageHeaders: t.Object({ 'ocs-apirequest': t.Boolean({ default: true }) }),
  signalingGetWelcomeMessageResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        version: t.String(),
        warning: t.Optional(t.String()),
        features: t.Optional(t.Array(t.String(), { minItems: 1 })),
      }),
    }),
  }),
  signalingGetWelcomeMessageResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingGetWelcomeMessageResponse403: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingGetWelcomeMessageResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingGetWelcomeMessageResponse500: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ error: t.String(), version: t.Optional(t.String()) }),
    }),
  }),
  recordingBackendParams: t.Object({ apiVersion: t.Literal('v1', { default: 'v1' }) }),
  recordingBackendHeaders: t.Object({
    'talk-recording-random': t.Optional(t.String()),
    'talk-recording-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  recordingBackendResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingBackendResponse400: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        type: t.String(),
        error: t.Object({ code: t.String(), message: t.String() }),
      }),
    }),
  }),
  recordingBackendResponse403: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        type: t.String(),
        error: t.Object({ code: t.String(), message: t.String() }),
      }),
    }),
  }),
  recordingBackendResponse404: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        type: t.String(),
        error: t.Object({ code: t.String(), message: t.String() }),
      }),
    }),
  }),
  recordingRequestUploadParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  recordingRequestUploadHeaders: t.Object({
    'talk-recording-random': t.Optional(t.String()),
    'talk-recording-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  recordingRequestUploadBody: t.Object({
    owner: t.String({ description: 'User that will own the recording file.' }),
    fileName: t.String({
      description:
        'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
    }),
  }),
  recordingRequestUploadResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({ token: t.String(), password: t.String(), fileName: t.String() }),
    }),
  }),
  recordingRequestUploadResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  recordingRequestUploadResponse401: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        type: t.String(),
        error: t.Object({ code: t.String(), message: t.String() }),
      }),
    }),
  }),
  recordingStoreParams: t.Object({
    apiVersion: t.Literal('v1', { default: 'v1' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  recordingStoreHeaders: t.Object({
    'talk-recording-random': t.Optional(t.String()),
    'talk-recording-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  recordingStoreBody: t.Object({
    owner: t.Optional(
      t.Union([
        t.String({
          description:
            'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
        }),
        t.Null(),
      ]),
    ),
    fileName: t.Optional(
      t.Union([
        t.String({
          description:
            'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
          default: null,
        }),
        t.Null(),
      ]),
    ),
  }),
  recordingStoreResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  recordingStoreResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Object({ error: t.String() }) }),
  }),
  recordingStoreResponse401: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        type: t.String(),
        error: t.Object({ code: t.String(), message: t.String() }),
      }),
    }),
  }),
  roomVerifyDialInPinDeprecatedParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
    pin: t.String({ pattern: '^\\d{7,32}$' }),
  }),
  roomVerifyDialInPinDeprecatedHeaders: t.Object({
    'talk-sipbridge-random': t.Optional(t.String()),
    'talk-sipbridge-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomVerifyDialInPinDeprecatedResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomVerifyDialInPinDeprecatedResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialInPinDeprecatedResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialInPinDeprecatedResponse501: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialInPinParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomVerifyDialInPinHeaders: t.Object({
    'talk-sipbridge-random': t.Optional(t.String()),
    'talk-sipbridge-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomVerifyDialInPinBody: t.Object({
    pin: t.String({ description: 'PIN the participant used to dial-in' }),
  }),
  roomVerifyDialInPinResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomVerifyDialInPinResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialInPinResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialInPinResponse501: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomDirectDialInParams: t.Object({ apiVersion: t.Literal('v4', { default: 'v4' }) }),
  roomDirectDialInHeaders: t.Object({
    'talk-sipbridge-random': t.Optional(t.String()),
    'talk-sipbridge-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomDirectDialInBody: t.Object({
    phoneNumber: t.String({ description: 'Phone number that is called' }),
    caller: t.String({ description: 'Phone number of the person calling in' }),
  }),
  roomDirectDialInResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomDirectDialInResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomDirectDialInResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomDirectDialInResponse500: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomDirectDialInResponse501: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialOutNumberParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomVerifyDialOutNumberHeaders: t.Object({
    'talk-sipbridge-random': t.Optional(t.String()),
    'talk-sipbridge-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomVerifyDialOutNumberBody: t.Object({
    number: t.String({ description: 'E164 formatted phone number' }),
    options: t.Optional(
      t.Object(
        {
          actorId: t.Optional(t.String()),
          actorType: t.Optional(t.String()),
          attendeeId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        },
        { description: 'Additional details to verify the validity of the request', default: {} },
      ),
    ),
  }),
  roomVerifyDialOutNumberResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomVerifyDialOutNumberResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialOutNumberResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialOutNumberResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomVerifyDialOutNumberResponse501: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomCreateGuestByDialInParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomCreateGuestByDialInHeaders: t.Object({
    'talk-sipbridge-random': t.Optional(t.String()),
    'talk-sipbridge-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomCreateGuestByDialInResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: RoomSchema }),
  }),
  roomCreateGuestByDialInResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomCreateGuestByDialInResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRejectedDialOutRequestParams: t.Object({
    apiVersion: t.Literal('v4', { default: 'v4' }),
    token: t.String({ pattern: '^[a-z0-9]{4,30}$' }),
  }),
  roomRejectedDialOutRequestQuery: t.Object({
    callId: t.String(),
    options: t.Optional(t.String()),
  }),
  roomRejectedDialOutRequestHeaders: t.Object({
    'talk-sipbridge-random': t.Optional(t.String()),
    'talk-sipbridge-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  roomRejectedDialOutRequestResponse200: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRejectedDialOutRequestResponse400: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRejectedDialOutRequestResponse401: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRejectedDialOutRequestResponse404: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  roomRejectedDialOutRequestResponse501: t.Object({
    ocs: t.Object({ meta: OCSMetaSchema, data: t.Unknown() }),
  }),
  signalingBackendParams: t.Object({ apiVersion: t.Literal('v3', { default: 'v3' }) }),
  signalingBackendHeaders: t.Object({
    'spreed-signaling-random': t.Optional(t.String()),
    'spreed-signaling-checksum': t.Optional(t.String()),
    'ocs-apirequest': t.Boolean({ default: true }),
  }),
  signalingBackendResponse200: t.Object({
    ocs: t.Object({
      meta: OCSMetaSchema,
      data: t.Object({
        type: t.String(),
        error: t.Optional(t.Object({ code: t.String(), message: t.String() })),
        auth: t.Optional(
          t.Object({
            version: t.String(),
            userid: t.Optional(t.String()),
            user: t.Optional(t.Record(t.String(), t.Object({}))),
          }),
        ),
        room: t.Optional(
          t.Object({
            version: t.String(),
            roomid: t.Optional(t.String()),
            properties: t.Optional(t.Record(t.String(), t.Object({}))),
            permissions: t.Optional(t.Array(t.String())),
            session: t.Optional(t.Record(t.String(), t.Object({}))),
          }),
        ),
      }),
    }),
  }),
} as const

export type OcsModel = { [k in keyof typeof OcsModel]: UnwrapSchema<(typeof OcsModel)[k]> }
