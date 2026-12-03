import { Elysia, t } from 'elysia'
import {
  ActionMessageSchema,
  AdminConfigValueSchema,
  AdminFederationConfigSchema,
  AdminLogSchema,
  AdminNotificationsConfigSchema,
  AdminServerConfigSchema,
  AdminStatusSchema,
  AdminVideoSettingsSchema,
  AdminWebConfigSchema,
  AdminYPInfoSchema,
  AutoplayModeSchema,
  BaseAPIResponseSchema,
  BroadcasterSchema,
  BrowserNotificationConfigurationSchema,
  ChatClientSchema,
  ChatClientsSchema,
  ChatMessagesSchema,
  CollectedMetricsSchema,
  CurrentBroadcastSchema,
  DiscordNotificationConfigurationSchema,
  EventSchema,
  ExternalAPIUserSchema,
  ExternalActionSchema,
  FederatedActionSchema,
  FederatedActivitySchema,
  FederatedServerSchema,
  FollowerSchema,
  FollowersSchema,
  GeoDetailsSchema,
  IPAddressSchema,
  InboundStreamDetailsSchema,
  LatencyLevelSchema,
  MessageEventSchema,
  MessageVisibilityUpdateSchema,
  PaginatedFederatedActivitySchema,
  PaginatedFollowersSchema,
  PaginatedUsersSchema,
  PlaybackClientSchema,
  PlaybackClientHealthSchema,
  S3InfoSchema,
  SocialHandleSchema,
  StreamHealthOverviewSchema,
  StreamKeySchema,
  StreamOutputVariantSchema,
  SystemMessageSchema,
  TimestampedValueSchema,
  UserSchema,
  UserEventSchema,
  UserMessageSchema,
  UserWithDisabledReasonSchema,
  UsersSchema,
  ViewerSchema,
  WebhookSchema,
  WebhookEventTypeSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    ActionMessage: ActionMessageSchema,
    AdminConfigValue: AdminConfigValueSchema,
    AdminFederationConfig: AdminFederationConfigSchema,
    AdminLog: AdminLogSchema,
    AdminNotificationsConfig: AdminNotificationsConfigSchema,
    AdminServerConfig: AdminServerConfigSchema,
    AdminStatus: AdminStatusSchema,
    AdminVideoSettings: AdminVideoSettingsSchema,
    AdminWebConfig: AdminWebConfigSchema,
    AdminYPInfo: AdminYPInfoSchema,
    AutoplayMode: AutoplayModeSchema,
    BaseAPIResponse: BaseAPIResponseSchema,
    Broadcaster: BroadcasterSchema,
    BrowserNotificationConfiguration: BrowserNotificationConfigurationSchema,
    ChatClient: ChatClientSchema,
    ChatClients: ChatClientsSchema,
    ChatMessages: ChatMessagesSchema,
    CollectedMetrics: CollectedMetricsSchema,
    CurrentBroadcast: CurrentBroadcastSchema,
    DiscordNotificationConfiguration: DiscordNotificationConfigurationSchema,
    Event: EventSchema,
    ExternalAPIUser: ExternalAPIUserSchema,
    ExternalAction: ExternalActionSchema,
    FederatedAction: FederatedActionSchema,
    FederatedActivity: FederatedActivitySchema,
    FederatedServer: FederatedServerSchema,
    Follower: FollowerSchema,
    Followers: FollowersSchema,
    GeoDetails: GeoDetailsSchema,
    IPAddress: IPAddressSchema,
    InboundStreamDetails: InboundStreamDetailsSchema,
    LatencyLevel: LatencyLevelSchema,
    MessageEvent: MessageEventSchema,
    MessageVisibilityUpdate: MessageVisibilityUpdateSchema,
    PaginatedFederatedActivity: PaginatedFederatedActivitySchema,
    PaginatedFollowers: PaginatedFollowersSchema,
    PaginatedUsers: PaginatedUsersSchema,
    PlaybackClient: PlaybackClientSchema,
    PlaybackClientHealth: PlaybackClientHealthSchema,
    S3Info: S3InfoSchema,
    SocialHandle: SocialHandleSchema,
    StreamHealthOverview: StreamHealthOverviewSchema,
    StreamKey: StreamKeySchema,
    StreamOutputVariant: StreamOutputVariantSchema,
    SystemMessage: SystemMessageSchema,
    TimestampedValue: TimestampedValueSchema,
    User: UserSchema,
    UserEvent: UserEventSchema,
    UserMessage: UserMessageSchema,
    UserWithDisabledReason: UserWithDisabledReasonSchema,
    Users: UsersSchema,
    Viewer: ViewerSchema,
    Webhook: WebhookSchema,
    WebhookEventType: WebhookEventTypeSchema,
  })
  .get('/admin/status', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminStatus',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get current inboard broadcaster',
      operationId: 'StatusAdmin',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/status', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects'], operationId: 'StatusAdminOptions' },
  })
  .post('/admin/disconnect', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Disconnect inbound stream',
      operationId: 'DisconnectInboundConnection',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/disconnect', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Video'], operationId: 'DisconnectInboundConnectionOptions' },
  })
  .get('/admin/serverconfig', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminServerConfig',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get the current server config',
      operationId: 'GetServerConfig',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/serverconfig', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects'], operationId: 'GetServerConfigOptions' },
  })
  .get('/admin/viewersOverTime', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetViewersOverTimeQuery,
    response: {
      200: AdminModel.GetViewersOverTimeResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get viewer count over time',
      operationId: 'GetViewersOverTime',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/viewersOverTime', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects'], operationId: 'GetViewersOverTimeOptions' },
  })
  .get('/admin/viewers', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetActiveViewersResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get active viewers',
      operationId: 'GetActiveViewers',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/viewers', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Video'], operationId: 'GetActiveViewersOptions' },
  })
  .get('/admin/viewers/playback', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetPlaybackClientsResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Get the playback clients of active viewers with their current playback health',
      description:
        'One entry per playback client currently watching, with the most recent playback measurements\nfor that client. Clients that report CMCD are identified by their player-supplied session ID,\nwhich distinguishes players sharing an address; every other client is identified the same way\nviewers are. A viewer with no playback measurements is still listed, with a null `playback`.',
      operationId: 'GetPlaybackClients',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/viewers/playback', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Video'], operationId: 'GetPlaybackClientsOptions' },
  })
  .get('/admin/hardwarestats', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetHardwareStatsResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get the current hardware stats',
      operationId: 'GetHardwareStats',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/hardwarestats', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects'], operationId: 'GetHardwareStatsOptions' },
  })
  .get('/admin/chat/clients', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ChatClients',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Get a detailed list of currently connected chat clients',
      operationId: 'GetConnectedChatClients',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/clients', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'GetConnectedChatClientsOptions' },
  })
  .get('/admin/chat/messages', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ChatMessages',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Get all chat messages for the admin, unfiltered',
      operationId: 'GetChatMessagesAdmin',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/messages', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'GetChatMessagesAdminOptions' },
  })
  .post('/admin/chat/messagevisibility', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MessageVisibilityUpdate',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Update visibility of chat messages',
      operationId: 'UpdateMessageVisibilityAdmin',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/messagevisibility', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'UpdateMessageVisibilityAdminOptions' },
  })
  .post('/admin/chat/users/setenabled', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.UpdateUserEnabledAdminBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Enable or disable a user',
      operationId: 'UpdateUserEnabledAdmin',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/users/setenabled', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'UpdateUserEnabledAdminOptions' },
  })
  .get('/admin/chat/users/disabled', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Users', 400: 'BaseAPIResponse', 401: t.Void(), default: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Get a list of disabled users',
      operationId: 'GetDisabledUsers',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/users/disabled', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'GetDisabledUsersOptions' },
  })
  .post('/admin/chat/users/ipbans/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Ban an IP address',
      operationId: 'BanIPAddress',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/users/ipbans/create', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'BanIPAddressOptions' },
  })
  .post('/admin/chat/users/ipbans/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Remove an IP ban',
      operationId: 'UnbanIPAddress',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/users/ipbans/remove', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'UnbanIPAddressOptions' },
  })
  .get('/admin/chat/users/ipbans', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetIPAddressBansResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Get all banned IP addresses',
      operationId: 'GetIPAddressBans',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/users/ipbans', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'GetIPAddressBansOptions' },
  })
  .post('/admin/chat/users/setmoderator', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.UpdateUserModeratorBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Set moderator status for a user',
      operationId: 'UpdateUserModerator',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/users/setmoderator', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Chat'], operationId: 'UpdateUserModeratorOptions' },
  })
  .get('/admin/chat/users/moderators', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Users', 400: 'BaseAPIResponse', 401: t.Void(), default: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Get a list of moderator users',
      operationId: 'GetModerators',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/chat/users/moderators', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'GetModeratorsOptions' },
  })
  .get('/admin/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetUsersQuery,
    response: {
      200: 'PaginatedUsers',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get a paginated list of all users',
      operationId: 'GetUsers',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/users', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'GetUsersOptions' },
  })
  .post('/admin/users/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.DeleteUserBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Permanently delete a user and all of their data',
      operationId: 'DeleteUser',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/users/delete', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'DeleteUserOptions' },
  })
  .get('/admin/logs', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetLogsResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get all logs',
      operationId: 'GetLogs',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/logs', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'GetLogsOptions' },
  })
  .get('/admin/logs/warnings', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetWarningsResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get warning/error logs',
      operationId: 'GetWarnings',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/logs/warnings', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'GetWarningsOptions' },
  })
  .get('/admin/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetFollowersAdminQuery,
    response: {
      200: 'PaginatedFollowers',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Get followers',
      operationId: 'GetFollowersAdmin',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/followers', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'GetFollowersAdminOptions' },
  })
  .get('/admin/followers/pending', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Followers',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Get a list of pending follow requests',
      operationId: 'GetPendingFollowRequests',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/followers/pending', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'GetPendingFollowRequestsOptions',
    },
  })
  .get('/admin/followers/blocked', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Followers',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Get a list of rejected or blocked follows',
      operationId: 'GetBlockedAndRejectedFollowers',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/followers/blocked', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'GetBlockedAndRejectedFollowersOptions',
    },
  })
  .get('/admin/followers/directory', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Followers',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Get directories that are featuring/listing this server',
      operationId: 'GetDirectoryFollowers',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/followers/directory', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'GetDirectoryFollowersOptions',
    },
  })
  .post('/admin/followers/approve', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.ApproveFollowerBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Set the following state of a follower or follow request',
      operationId: 'ApproveFollower',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/followers/approve', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'ApproveFollowerOptions',
    },
  })
  .post('/admin/followers/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.RemoveFollowerBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Remove a follower without blocking them (they may follow again)',
      operationId: 'RemoveFollower',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/followers/remove', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'RemoveFollowerOptions',
    },
  })
  .post('/admin/emoji/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.UploadCustomEmojiBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Upload custom emoji',
      operationId: 'UploadCustomEmoji',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/emoji/upload', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'UploadCustomEmojiOptions',
    },
  })
  .post('/admin/emoji/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.DeleteCustomEmojiBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Delete custom emoji',
      operationId: 'DeleteCustomEmoji',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/emoji/delete', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'DeleteCustomEmojiOptions',
    },
  })
  .post('/admin/config/adminpass', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Change the current admin password',
      operationId: 'SetAdminPassword',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/adminpass', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetAdminPasswordOptions' },
  })
  .post('/admin/config/streamkeys', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetStreamKeysBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Set an array of valid stream keys',
      operationId: 'SetStreamKeys',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/streamkeys', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetStreamKeysOptions' },
  })
  .post('/admin/config/pagecontent', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Change the extra page content in memory',
      operationId: 'SetExtraPageContent',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/pagecontent', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetExtraPageContentOptions' },
  })
  .post('/admin/config/streamtitle', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Change the stream title',
      operationId: 'SetStreamTitle',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/streamtitle', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetStreamTitleOptions' },
  })
  .post('/admin/config/name', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Objects', 'Internal', 'Admin'],
      summary: 'Change the server name',
      operationId: 'SetServerName',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/name', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetServerNameOptions' },
  })
  .post('/admin/config/serversummary', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Objects', 'Internal', 'Admin'],
      summary: 'Change the server summary',
      operationId: 'SetServerSummary',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/serversummary', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetServerSummaryOptions' },
  })
  .post('/admin/config/offlinemessage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Objects', 'Internal', 'Admin'],
      summary: 'Change the offline message',
      operationId: 'SetCustomOfflineMessage',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/offlinemessage', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin'],
      operationId: 'SetCustomOfflineMessageOptions',
    },
  })
  .post('/admin/config/welcomemessage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Change the welcome message',
      operationId: 'SetServerWelcomeMessage',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/welcomemessage', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetServerWelcomeMessageOptions',
    },
  })
  .post('/admin/config/chat/disable', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Disable chat',
      operationId: 'SetChatDisabled',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/chat/disable', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetChatDisabledOptions',
    },
  })
  .post('/admin/config/chat/joinmessagesenabled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Enable chat for user join messages',
      operationId: 'SetChatJoinMessagesEnabled',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/chat/joinmessagesenabled', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetChatJoinMessagesEnabledOptions',
    },
  })
  .post('/admin/config/chat/establishedusermode', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Enable/disable chat established user mode',
      operationId: 'SetEnableEstablishedChatUserMode',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/chat/establishedusermode', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetEnableEstablishedChatUserModeOptions',
    },
  })
  .post('/admin/config/chat/forbiddenusernames', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetForbiddenUsernameListBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Set chat usernames that are not allowed',
      operationId: 'SetForbiddenUsernameList',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/chat/forbiddenusernames', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetForbiddenUsernameListOptions',
    },
  })
  .post('/admin/config/chat/suggestedusernames', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetSuggestedUsernameListBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Set the suggested chat usernames that will be assigned automatically',
      operationId: 'SetSuggestedUsernameList',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/chat/suggestedusernames', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetSuggestedUsernameListOptions',
    },
  })
  .post('/admin/config/chat/spamprotectionenabled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Set spam protection enabled',
      operationId: 'SetChatSpamProtectionEnabled',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/chat/spamprotectionenabled', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetChatSpamProtectionEnabledOptions',
    },
  })
  .post('/admin/config/chat/slurfilterenabled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Set slur filter enabled',
      operationId: 'SetChatSlurFilterEnabled',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/chat/slurfilterenabled', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetChatSlurFilterEnabledOptions',
    },
  })
  .post('/admin/config/chat/requireauthentication', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Set require authentication for chat',
      operationId: 'SetChatRequireAuthentication',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/chat/requireauthentication', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetChatRequireAuthenticationOptions',
    },
  })
  .post('/admin/config/video/codec', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Set video codec',
      operationId: 'SetVideoCodec',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/video/codec', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      operationId: 'SetVideoCodecOptions',
    },
  })
  .post('/admin/config/video/streamlatencylevel', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Set the number of video segments and duration per segment in a playlist',
      operationId: 'SetStreamLatencyLevel',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/video/streamlatencylevel', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      operationId: 'SetStreamLatencyLevelOptions',
    },
  })
  .post('/admin/config/video/streamoutputvariants', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetStreamOutputVariantsBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Set an array of video output configurations',
      operationId: 'SetStreamOutputVariants',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/video/streamoutputvariants', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      operationId: 'SetStreamOutputVariantsOptions',
    },
  })
  .post('/admin/config/appearance', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetCustomColorVariableValuesBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Set style/color/css values',
      operationId: 'SetCustomColorVariableValues',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/appearance', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin'],
      operationId: 'SetCustomColorVariableValuesOptions',
    },
  })
  .post('/admin/config/logo', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update logo',
      operationId: 'SetLogo',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/logo', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetLogoOptions' },
  })
  .post('/admin/config/favicon', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Upload custom favicon',
      operationId: 'SetFavicon',
      security: [{ BasicAuth: [] }],
    },
  })
  .delete('/admin/config/favicon', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BaseAPIResponse', 401: t.Void(), default: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Reset favicon to default',
      operationId: 'ResetFavicon',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/favicon', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetFaviconOptions' },
  })
  .post('/admin/config/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update server tags',
      operationId: 'SetTags',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/tags', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetTagsOptions' },
  })
  .post('/admin/config/ffmpegpath', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update FFMPEG path',
      operationId: 'SetFfmpegPath',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/ffmpegpath', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetFfmpegPathOptions' },
  })
  .post('/admin/config/webserverport', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update server port',
      operationId: 'SetWebServerPort',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/webserverport', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetWebServerPortOptions' },
  })
  .post('/admin/config/webserverip', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update server IP address',
      operationId: 'SetWebServerIP',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/webserverip', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetWebServerIPOptions' },
  })
  .post('/admin/config/rtmpserverport', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Update RTMP post',
      operationId: 'SetRTMPServerPort',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/rtmpserverport', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      operationId: 'SetRTMPServerPortOptions',
    },
  })
  .post('/admin/config/rtmpserverbindaddress', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Update RTMP server bind address',
      operationId: 'SetRTMPServerBindAddress',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/rtmpserverbindaddress', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      operationId: 'SetRTMPServerBindAddressOptions',
    },
  })
  .post('/admin/config/sockethostoverride', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Chat'],
      summary: 'Update websocket host override',
      operationId: 'SetSocketHostOverride',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/sockethostoverride', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Chat'],
      operationId: 'SetSocketHostOverrideOptions',
    },
  })
  .post('/admin/config/videoservingendpoint', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Update custom video serving endpoint',
      operationId: 'SetVideoServingEndpoint',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/videoservingendpoint', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      operationId: 'SetVideoServingEndpointOptions',
    },
  })
  .post('/admin/config/nsfw', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update NSFW marking',
      operationId: 'SetNSFW',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/nsfw', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetNSFWOptions' },
  })
  .post('/admin/config/autoplay', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update autoplay behavior',
      operationId: 'SetAutoplay',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/autoplay', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetAutoplayOptions' },
  })
  .post('/admin/config/directoryenabled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update directory enabled',
      operationId: 'SetDirectoryEnabled',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/directoryenabled', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetDirectoryEnabledOptions' },
  })
  .post('/admin/config/socialhandles', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetSocialHandlesBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update social handles',
      operationId: 'SetSocialHandles',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/socialhandles', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetSocialHandlesOptions' },
  })
  .post('/admin/config/s3', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetS3ConfigurationBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Update S3 configuration',
      operationId: 'SetS3Configuration',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/s3', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      operationId: 'SetS3ConfigurationOptions',
    },
  })
  .post('/admin/config/serverurl', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update server url',
      operationId: 'SetServerURL',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/serverurl', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetServerURLOptions' },
  })
  .post('/admin/config/externalactions', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetExternalActionsBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update external action links',
      operationId: 'SetExternalActions',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/externalactions', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetExternalActionsOptions' },
  })
  .post('/admin/config/customstyles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update custom styles',
      operationId: 'SetCustomStyles',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/customstyles', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetCustomStylesOptions' },
  })
  .post('/admin/config/customjavascript', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update custom JavaScript',
      operationId: 'SetCustomJavascript',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/customjavascript', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetCustomJavascriptOptions' },
  })
  .post('/admin/config/hideviewercount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update hide viewer count',
      operationId: 'SetHideViewerCount',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/hideviewercount', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'SetHideViewerCountOptions' },
  })
  .post('/admin/config/disablesearchindexing', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Update search indexing',
      operationId: 'SetDisableSearchIndexing',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/disablesearchindexing', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin'],
      operationId: 'SetDisableSearchIndexingOptions',
    },
  })
  .post('/admin/config/federation/enable', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Enable/disable federation features',
      operationId: 'SetFederationEnabled',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/federation/enable', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SetFederationEnabledOptions',
    },
  })
  .post('/admin/config/federation/private', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Set if federation activities are private',
      operationId: 'SetFederationActivityPrivate',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/federation/private', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SetFederationActivityPrivateOptions',
    },
  })
  .post('/admin/config/federation/showengagement', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Set if fediverse engagement appears in chat',
      operationId: 'SetFederationShowEngagement',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/federation/showengagement', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SetFederationShowEngagementOptions',
    },
  })
  .post('/admin/config/federation/enablequotes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Set if posts from this server can be quoted',
      operationId: 'SetFederationEnableQuotes',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/federation/enablequotes', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SetFederationEnableQuotesOptions',
    },
  })
  .post('/admin/config/federation/hidefollowers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Set if the public followers tab is hidden on the web UI',
      operationId: 'SetFederationHideFollowersTab',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/federation/hidefollowers', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SetFederationHideFollowersTabOptions',
    },
  })
  .post('/admin/config/federation/username', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Set local federated username',
      operationId: 'SetFederationUsername',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/federation/username', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SetFederationUsernameOptions',
    },
  })
  .post('/admin/config/federation/livemessage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Set federated go live message',
      operationId: 'SetFederationGoLiveMessage',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/federation/livemessage', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SetFederationGoLiveMessageOptions',
    },
  })
  .post('/admin/config/federation/blockdomains', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Set Federation blocked domains',
      operationId: 'SetFederationBlockDomains',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/federation/blockdomains', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SetFederationBlockDomainsOptions',
    },
  })
  .get('/admin/federation/servers', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetAdminFederatedServersResponse200,
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Federation'],
      summary: 'Get all federated servers (admin), including pending requests',
      operationId: 'GetAdminFederatedServers',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/admin/federation/servers', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.AddFederatedServerBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Federation'],
      summary: 'Add a federated server to follow',
      operationId: 'AddFederatedServer',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/federation/servers', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Federation'],
      operationId: 'AddFederatedServerOptions',
    },
  })
  .delete('/admin/federation/servers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.RemoveFederatedServerParams,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      404: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Federation'],
      summary: 'Remove a federated server',
      operationId: 'RemoveFederatedServer',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/federation/servers/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.RemoveFederatedServerOptionsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Federation'],
      operationId: 'RemoveFederatedServerOptions',
    },
  })
  .put('/admin/federation/servers/:id/reorder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.ReorderFederatedServerParams,
    body: AdminModel.ReorderFederatedServerBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Federation'],
      summary: 'Move a federated server up or down in the priority order',
      operationId: 'ReorderFederatedServer',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/federation/servers/:id/reorder', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.ReorderFederatedServerOptionsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Federation'],
      operationId: 'ReorderFederatedServerOptions',
    },
  })
  .get('/admin/federation/feature-requests', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetFeatureRequestsResponse200,
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Federation'],
      summary: "Get pending requests from other servers to feature this server's stream",
      operationId: 'GetFeatureRequests',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/admin/config/notifications/discord', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetDiscordNotificationConfigurationBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Notifications'],
      summary: 'Configure Discord notifications',
      operationId: 'SetDiscordNotificationConfiguration',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/notifications/discord', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      operationId: 'SetDiscordNotificationConfigurationOptions',
    },
  })
  .post('/admin/config/notifications/browser', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.SetBrowserNotificationConfigurationBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Notifications'],
      summary: 'Configure Browser notifications',
      operationId: 'SetBrowserNotificationConfiguration',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/config/notifications/browser', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      operationId: 'SetBrowserNotificationConfigurationOptions',
    },
  })
  .get('/admin/webhooks', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetWebhooksResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Notifications'],
      summary: 'Get all the webhooks',
      operationId: 'GetWebhooks',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/webhooks', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      operationId: 'GetWebhooksOptions',
    },
  })
  .post('/admin/webhooks/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.DeleteWebhookBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Notifications'],
      summary: 'Delete a single webhook',
      operationId: 'DeleteWebhook',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/webhooks/delete', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      operationId: 'DeleteWebhookOptions',
    },
  })
  .post('/admin/webhooks/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.CreateWebhookBody,
    response: { 200: 'Webhook', 400: 'BaseAPIResponse', 401: t.Void(), default: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal', 'Admin', 'Notifications'],
      summary: 'Create a single webhook',
      operationId: 'CreateWebhook',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/webhooks/create', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Notifications'],
      operationId: 'CreateWebhookOptions',
    },
  })
  .get('/admin/accesstokens', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetExternalAPIUsersResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Get all access tokens',
      operationId: 'GetExternalAPIUsers',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/accesstokens', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'GetExternalAPIUsersOptions' },
  })
  .post('/admin/accesstokens/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.DeleteExternalAPIUserBody,
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Delete a single external API user',
      operationId: 'DeleteExternalAPIUser',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/accesstokens/delete', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'DeleteExternalAPIUserOptions' },
  })
  .post('/admin/accesstokens/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.CreateExternalAPIUserBody,
    response: {
      200: 'ExternalAPIUser',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Create a single access token',
      operationId: 'CreateExternalAPIUser',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/accesstokens/create', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'CreateExternalAPIUserOptions' },
  })
  .post('/admin/yp/reset', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Reset YP configuration',
      operationId: 'ResetYPRegistration',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/yp/reset', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal', 'Admin'], operationId: 'ResetYPRegistrationOptions' },
  })
  .get('/admin/metrics/video', () => { throw new Error('Not implemented') }, {
    response: {
      200: AdminModel.GetVideoPlaybackMetricsResponse200,
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Video'],
      summary: 'Get video playback metrics',
      operationId: 'GetVideoPlaybackMetrics',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/metrics/video', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Video'],
      operationId: 'GetVideoPlaybackMetricsOptions',
    },
  })
  .get('/admin/prometheus', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'GetPrometheusAPI',
    },
  })
  .put('/admin/prometheus', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'PutPrometheusAPI',
    },
  })
  .post('/admin/prometheus', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'PostPrometheusAPI',
    },
  })
  .delete('/admin/prometheus', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'DeletePrometheusAPI',
    },
  })
  .options('/admin/prometheus', () => { throw new Error('Not implemented') }, {
    detail: {
      tags: ['Internal', 'Admin'],
      summary: 'Endpoint to interface with Prometheus',
      description:
        'This endpoint interfaces with the Prometheus metrics API.\n\nLearn more about it on the [Prometheus API docs](https://prometheus.io/docs/prometheus/latest/querying/api/)',
      operationId: 'OptionsPrometheusAPI',
    },
  })
  .post('/admin/federation/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdminConfigValue',
    response: {
      200: 'BaseAPIResponse',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: "Send a public message to the Fediverse from the server's user",
      operationId: 'SendFederatedMessage',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/federation/send', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'SendFederatedMessageOptions',
    },
  })
  .get('/admin/federation/actions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.GetFederatedActionsQuery,
    response: {
      200: 'PaginatedFederatedActivity',
      400: 'BaseAPIResponse',
      401: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: {
      tags: ['Internal', 'Admin', 'Social'],
      summary: 'Get a paginated list of federated activities',
      operationId: 'GetFederatedActions',
      security: [{ BasicAuth: [] }],
    },
  })
  .options('/admin/federation/actions', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Objects', 'Internal', 'Admin', 'Social'],
      operationId: 'GetFederatedActionsOptions',
    },
  })
