import { Elysia, t } from 'elysia'
import {
  AbuseSchema,
  AbuseMessageSchema,
  AbusePredefinedReasonsSchema,
  AbuseStateConstantSchema,
  AbuseStateSetSchema,
  AccountSchema,
  AccountSummarySchema,
  ActorSchema,
  ActorImageSchema,
  ActorInfoSchema,
  AddUserSchema,
  AddUserResponseSchema,
  BlockStatusSchema,
  CommentThreadPostResponseSchema,
  CommentThreadResponseSchema,
  CustomHomepageSchema,
  FileRedundancyInformationSchema,
  FollowSchema,
  GetMeVideoRatingSchema,
  ImportVideosInChannelCreateSchema,
  JobSchema,
  LiveVideoLatencyModeSchema,
  LiveVideoResponseSchema,
  LiveVideoSessionResponseSchema,
  LiveVideoUpdateSchema,
  NSFWPolicySchema,
  NotificationSchema,
  NotificationListResponseSchema,
  NotificationSettingValueSchema,
  OAuthClientSchema,
  OAuthTokenPasswordSchema,
  OAuthTokenRefreshTokenSchema,
  PlaybackMetricCreateSchema,
  PluginSchema,
  PluginResponseSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  RequestTwoFactorResponseSchema,
  SendClientLogSchema,
  ServerConfigSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  ServerStatsSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UpdateUserSchema,
  UserSchema,
  UserAdminFlagsSchema,
  UserRegistrationSchema,
  UserRegistrationAcceptOrRejectSchema,
  UserRegistrationRequestSchema,
  UserRoleSchema,
  UserViewingVideoSchema,
  UserWithStatsSchema,
  VideoSchema,
  VideoBlacklistSchema,
  VideoCaptionSchema,
  VideoCategorySetSchema,
  VideoChannelSchema,
  VideoChannelCreateSchema,
  VideoChannelEditSchema,
  VideoChannelListSchema,
  VideoChannelSummarySchema,
  VideoChannelSyncSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelSyncListSchema,
  VideoChannelUpdateSchema,
  VideoCommentSchema,
  VideoCommentThreadTreeSchema,
  VideoConstantNumberCategorySchema,
  VideoConstantNumberLicenceSchema,
  VideoConstantStringLanguageSchema,
  VideoDetailsSchema,
  VideoFileSchema,
  VideoImportSchema,
  VideoImportStateConstantSchema,
  VideoImportsListSchema,
  VideoInfoSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoListResponseSchema,
  VideoPlaylistSchema,
  VideoPlaylistPrivacyConstantSchema,
  VideoPlaylistPrivacySetSchema,
  VideoPlaylistTypeConstantSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacyConstantSchema,
  VideoPrivacySetSchema,
  VideoRatingSchema,
  VideoRedundancySchema,
  VideoResolutionConstantSchema,
  VideoResolutionSetSchema,
  VideoScheduledUpdateSchema,
  VideoSourceSchema,
  VideoStateConstantSchema,
  VideoStatsOverallSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  VideoStreamingPlaylistsSchema,
  VideoStreamingPlaylistsHLSSchema,
  VideoTokenResponseSchema,
  VideoUploadRequestCommonSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
  IdSchema,
  PasswordSchema,
  ShortUUIDSchema,
  UsernameSchema,
  UsernameChannelSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Abuse: AbuseSchema,
    AbuseMessage: AbuseMessageSchema,
    AbusePredefinedReasons: AbusePredefinedReasonsSchema,
    AbuseStateConstant: AbuseStateConstantSchema,
    AbuseStateSet: AbuseStateSetSchema,
    Account: AccountSchema,
    AccountSummary: AccountSummarySchema,
    Actor: ActorSchema,
    ActorImage: ActorImageSchema,
    ActorInfo: ActorInfoSchema,
    AddUser: AddUserSchema,
    AddUserResponse: AddUserResponseSchema,
    BlockStatus: BlockStatusSchema,
    CommentThreadPostResponse: CommentThreadPostResponseSchema,
    CommentThreadResponse: CommentThreadResponseSchema,
    CustomHomepage: CustomHomepageSchema,
    FileRedundancyInformation: FileRedundancyInformationSchema,
    Follow: FollowSchema,
    GetMeVideoRating: GetMeVideoRatingSchema,
    ImportVideosInChannelCreate: ImportVideosInChannelCreateSchema,
    Job: JobSchema,
    LiveVideoLatencyMode: LiveVideoLatencyModeSchema,
    LiveVideoResponse: LiveVideoResponseSchema,
    LiveVideoSessionResponse: LiveVideoSessionResponseSchema,
    LiveVideoUpdate: LiveVideoUpdateSchema,
    NSFWPolicy: NSFWPolicySchema,
    Notification: NotificationSchema,
    NotificationListResponse: NotificationListResponseSchema,
    NotificationSettingValue: NotificationSettingValueSchema,
    OAuthClient: OAuthClientSchema,
    OAuthTokenPassword: OAuthTokenPasswordSchema,
    OAuthTokenRefreshToken: OAuthTokenRefreshTokenSchema,
    PlaybackMetricCreate: PlaybackMetricCreateSchema,
    Plugin: PluginSchema,
    PluginResponse: PluginResponseSchema,
    PredefinedAbuseReasons: PredefinedAbuseReasonsSchema,
    RegisterUser: RegisterUserSchema,
    RequestTwoFactorResponse: RequestTwoFactorResponseSchema,
    SendClientLog: SendClientLogSchema,
    ServerConfig: ServerConfigSchema,
    ServerConfigAbout: ServerConfigAboutSchema,
    ServerConfigCustom: ServerConfigCustomSchema,
    ServerStats: ServerStatsSchema,
    UUIDv4: UUIDv4Schema,
    UpdateMe: UpdateMeSchema,
    UpdateUser: UpdateUserSchema,
    User: UserSchema,
    UserAdminFlags: UserAdminFlagsSchema,
    UserRegistration: UserRegistrationSchema,
    UserRegistrationAcceptOrReject: UserRegistrationAcceptOrRejectSchema,
    UserRegistrationRequest: UserRegistrationRequestSchema,
    UserRole: UserRoleSchema,
    UserViewingVideo: UserViewingVideoSchema,
    UserWithStats: UserWithStatsSchema,
    Video: VideoSchema,
    VideoBlacklist: VideoBlacklistSchema,
    VideoCaption: VideoCaptionSchema,
    VideoCategorySet: VideoCategorySetSchema,
    VideoChannel: VideoChannelSchema,
    VideoChannelCreate: VideoChannelCreateSchema,
    VideoChannelEdit: VideoChannelEditSchema,
    VideoChannelList: VideoChannelListSchema,
    VideoChannelSummary: VideoChannelSummarySchema,
    VideoChannelSync: VideoChannelSyncSchema,
    VideoChannelSyncCreate: VideoChannelSyncCreateSchema,
    VideoChannelSyncList: VideoChannelSyncListSchema,
    VideoChannelUpdate: VideoChannelUpdateSchema,
    VideoComment: VideoCommentSchema,
    VideoCommentThreadTree: VideoCommentThreadTreeSchema,
    VideoConstantNumberCategory: VideoConstantNumberCategorySchema,
    VideoConstantNumberLicence: VideoConstantNumberLicenceSchema,
    VideoConstantStringLanguage: VideoConstantStringLanguageSchema,
    VideoDetails: VideoDetailsSchema,
    VideoFile: VideoFileSchema,
    VideoImport: VideoImportSchema,
    VideoImportStateConstant: VideoImportStateConstantSchema,
    VideoImportsList: VideoImportsListSchema,
    VideoInfo: VideoInfoSchema,
    VideoLanguageSet: VideoLanguageSetSchema,
    VideoLicenceSet: VideoLicenceSetSchema,
    VideoListResponse: VideoListResponseSchema,
    VideoPlaylist: VideoPlaylistSchema,
    VideoPlaylistPrivacyConstant: VideoPlaylistPrivacyConstantSchema,
    VideoPlaylistPrivacySet: VideoPlaylistPrivacySetSchema,
    VideoPlaylistTypeConstant: VideoPlaylistTypeConstantSchema,
    VideoPlaylistTypeSet: VideoPlaylistTypeSetSchema,
    VideoPrivacyConstant: VideoPrivacyConstantSchema,
    VideoPrivacySet: VideoPrivacySetSchema,
    VideoRating: VideoRatingSchema,
    VideoRedundancy: VideoRedundancySchema,
    VideoResolutionConstant: VideoResolutionConstantSchema,
    VideoResolutionSet: VideoResolutionSetSchema,
    VideoScheduledUpdate: VideoScheduledUpdateSchema,
    VideoSource: VideoSourceSchema,
    VideoStateConstant: VideoStateConstantSchema,
    VideoStatsOverall: VideoStatsOverallSchema,
    VideoStatsRetention: VideoStatsRetentionSchema,
    VideoStatsTimeserie: VideoStatsTimeserieSchema,
    VideoStreamingPlaylists: VideoStreamingPlaylistsSchema,
    VideoStreamingPlaylistsHLS: VideoStreamingPlaylistsHLSSchema,
    VideoTokenResponse: VideoTokenResponseSchema,
    VideoUploadRequestCommon: VideoUploadRequestCommonSchema,
    VideoUploadRequestResumable: VideoUploadRequestResumableSchema,
    VideoUploadResponse: VideoUploadResponseSchema,
    Id: IdSchema,
    Password: PasswordSchema,
    ShortUUID: ShortUUIDSchema,
    Username: UsernameSchema,
    UsernameChannel: UsernameChannelSchema,
  })
  .get('/api/v1/abuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAbusesQuery,
    response: { 200: ApiModel.getAbusesResponse200 },
    detail: {
      tags: ['Abuses'],
      summary: 'List abuses',
      operationId: 'getAbuses',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/abuses', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1AbusesBody,
    response: { 200: ApiModel.postApiV1AbusesResponse200, 400: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Report an abuse',
      operationId: 'postApiV1Abuses',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/abuses/:abuseId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1AbusesByAbuseIdParams,
    body: ApiModel.putApiV1AbusesByAbuseIdBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Update an abuse',
      operationId: 'putApiV1AbusesByAbuseId',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .delete('/api/v1/abuses/:abuseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1AbusesByAbuseIdParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Delete an abuse',
      operationId: 'deleteApiV1AbusesByAbuseId',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .get('/api/v1/abuses/:abuseId/messages', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AbusesByAbuseIdMessagesParams,
    response: { 200: ApiModel.getApiV1AbusesByAbuseIdMessagesResponse200 },
    detail: {
      tags: ['Abuses'],
      summary: 'List messages of an abuse',
      operationId: 'getApiV1AbusesByAbuseIdMessages',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/abuses/:abuseId/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1AbusesByAbuseIdMessagesParams,
    body: ApiModel.postApiV1AbusesByAbuseIdMessagesBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Add message to an abuse',
      operationId: 'postApiV1AbusesByAbuseIdMessages',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/abuses/:abuseId/messages/:abuseMessageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1AbusesByAbuseIdMessagesByAbuseMessageIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Delete an abuse message',
      operationId: 'deleteApiV1AbusesByAbuseIdMessagesByAbuseMessageId',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAccountsQuery,
    response: { 200: ApiModel.getAccountsResponse200 },
    detail: { tags: ['Accounts'], summary: 'List accounts', operationId: 'getAccounts' },
  })
  .get('/api/v1/accounts/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountParams,
    response: { 200: 'Account', 404: t.Void() },
    detail: { tags: ['Accounts'], summary: 'Get an account', operationId: 'getAccount' },
  })
  .get('/api/v1/accounts/:name/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountFollowersParams,
    query: ApiModel.getAccountFollowersQuery,
    response: { 200: ApiModel.getAccountFollowersResponse200 },
    detail: {
      tags: ['Accounts'],
      summary: 'List followers of an account',
      operationId: 'getAccountFollowers',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/accounts/:name/ratings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByNameRatingsParams,
    query: ApiModel.getApiV1AccountsByNameRatingsQuery,
    response: { 200: ApiModel.getApiV1AccountsByNameRatingsResponse200 },
    detail: {
      tags: ['Accounts'],
      summary: 'List ratings of an account',
      operationId: 'getApiV1AccountsByNameRatings',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/accounts/:name/video-channel-syncs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByNameVideoChannelSyncsParams,
    query: ApiModel.getApiV1AccountsByNameVideoChannelSyncsQuery,
    response: { 200: 'VideoChannelSyncList' },
    detail: {
      tags: ['Video Channels', 'Channels Sync', 'Accounts'],
      summary: 'List the synchronizations of video channels of an account',
      operationId: 'getApiV1AccountsByNameVideoChannelSyncs',
    },
  })
  .get('/api/v1/accounts/:name/video-channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByNameVideoChannelsParams,
    query: ApiModel.getApiV1AccountsByNameVideoChannelsQuery,
    response: { 200: 'VideoChannelList' },
    detail: {
      tags: ['Video Channels', 'Accounts'],
      summary: 'List video channels of an account',
      operationId: 'getApiV1AccountsByNameVideoChannels',
    },
  })
  .get('/api/v1/accounts/:name/video-playlists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1AccountsByNameVideoPlaylistsParams,
    query: ApiModel.getApiV1AccountsByNameVideoPlaylistsQuery,
    response: { 200: ApiModel.getApiV1AccountsByNameVideoPlaylistsResponse200 },
    detail: {
      tags: ['Video Playlists', 'Accounts'],
      summary: 'List playlists of an account',
      operationId: 'getApiV1AccountsByNameVideoPlaylists',
    },
  })
  .get('/api/v1/accounts/:name/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountVideosParams,
    query: ApiModel.getAccountVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['Accounts', 'Video'],
      summary: 'List videos of an account',
      operationId: 'getAccountVideos',
    },
  })
  .get('/api/v1/blocklist/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1BlocklistStatusQuery,
    response: { 200: 'BlockStatus' },
    detail: {
      tags: ['Account Blocks', 'Server Blocks'],
      summary: 'Get block status of accounts/hosts',
      operationId: 'getApiV1BlocklistStatus',
    },
  })
  .get('/api/v1/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerConfig' },
    detail: {
      tags: ['Config'],
      summary: 'Get instance public configuration',
      operationId: 'getConfig',
    },
  })
  .get('/api/v1/config/about', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerConfigAbout' },
    detail: {
      tags: ['Config'],
      summary: 'Get instance "About" information',
      operationId: 'getAbout',
    },
  })
  .get('/api/v1/config/custom', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerConfigCustom' },
    detail: {
      tags: ['Config'],
      summary: 'Get instance runtime configuration',
      operationId: 'getCustomConfig',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .put('/api/v1/config/custom', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Set instance runtime configuration',
      operationId: 'putCustomConfig',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/config/custom', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Delete instance runtime configuration',
      operationId: 'delCustomConfig',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/custom-pages/homepage/instance', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CustomHomepage', 404: t.Void() },
    detail: {
      tags: ['Homepage'],
      summary: 'Get instance custom homepage',
      operationId: 'getApiV1CustomPagesHomepageInstance',
    },
  })
  .put('/api/v1/custom-pages/homepage/instance', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV1CustomPagesHomepageInstanceBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Homepage'],
      summary: 'Set instance custom homepage',
      operationId: 'putApiV1CustomPagesHomepageInstance',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/jobs/pause', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Job'],
      summary: 'Pause job queue',
      operationId: 'postApiV1JobsPause',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/jobs/resume', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Job'],
      summary: 'Resume job queue',
      operationId: 'postApiV1JobsResume',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/jobs/:state', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getJobsParams,
    query: ApiModel.getJobsQuery,
    response: { 200: ApiModel.getJobsResponse200 },
    detail: {
      tags: ['Job'],
      summary: 'List instance jobs',
      operationId: 'getJobs',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/metrics/playback', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlaybackMetricCreate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Stats'],
      summary: 'Create playback metrics',
      description: 'These metrics are exposed by OpenTelemetry metrics exporter if enabled.',
      operationId: 'postApiV1MetricsPlayback',
    },
  })
  .get('/api/v1/oauth-clients/local', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OAuthClient' },
    detail: {
      tags: ['Session'],
      summary: 'Login prerequisite',
      description:
        'You need to retrieve a client id and secret before [logging in](#operation/getOAuthToken).',
      operationId: 'getOAuthClient',
    },
  })
  .get('/api/v1/plugins', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPluginsQuery,
    response: { 200: 'PluginResponse' },
    detail: {
      tags: ['Plugins'],
      summary: 'List plugins',
      operationId: 'getPlugins',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/plugins/available', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAvailablePluginsQuery,
    response: { 200: 'PluginResponse', 503: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'List available plugins',
      operationId: 'getAvailablePlugins',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/plugins/install', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.addPluginBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'Install a plugin',
      operationId: 'addPlugin',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/plugins/uninstall', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.uninstallPluginBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'Uninstall a plugin',
      operationId: 'uninstallPlugin',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/plugins/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updatePluginBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'Update a plugin',
      operationId: 'updatePlugin',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/plugins/:npmName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPluginParams,
    response: { 200: 'Plugin', 404: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'Get a plugin',
      operationId: 'getPlugin',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/plugins/:npmName/public-settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1PluginsByNpmNamePublicSettingsParams,
    response: { 200: ApiModel.getApiV1PluginsByNpmNamePublicSettingsResponse200, 404: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: "Get a plugin's public settings",
      operationId: 'getApiV1PluginsByNpmNamePublicSettings',
    },
  })
  .get('/api/v1/plugins/:npmName/registered-settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1PluginsByNpmNameRegisteredSettingsParams,
    response: {
      200: ApiModel.getApiV1PluginsByNpmNameRegisteredSettingsResponse200,
      404: t.Void(),
    },
    detail: {
      tags: ['Plugins'],
      summary: "Get a plugin's registered settings",
      operationId: 'getApiV1PluginsByNpmNameRegisteredSettings',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .put('/api/v1/plugins/:npmName/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1PluginsByNpmNameSettingsParams,
    body: ApiModel.putApiV1PluginsByNpmNameSettingsBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: "Set a plugin's settings",
      operationId: 'putApiV1PluginsByNpmNameSettings',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/search/video-channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchChannelsQuery,
    response: { 200: 'VideoChannelList', 500: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search channels',
      operationId: 'searchChannels',
      callbacks: {
        'searchTarget === search-index': { $ref: '#/components/callbacks/searchIndex' },
      },
    },
  })
  .get('/api/v1/search/video-playlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchPlaylistsQuery,
    response: { 200: ApiModel.searchPlaylistsResponse200, 500: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search playlists',
      operationId: 'searchPlaylists',
      callbacks: {
        'searchTarget === search-index': { $ref: '#/components/callbacks/searchIndex' },
      },
    },
  })
  .get('/api/v1/search/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchVideosQuery,
    response: { 200: 'VideoListResponse', 500: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search videos',
      operationId: 'searchVideos',
      callbacks: {
        'searchTarget === search-index': { $ref: '#/components/callbacks/searchIndex' },
      },
    },
  })
  .get('/api/v1/server/audit-logs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getInstanceAuditLogsResponse200 },
    detail: {
      tags: ['Logs'],
      summary: 'Get instance audit logs',
      operationId: 'getInstanceAuditLogs',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/blocklist/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ServerBlocklistAccountsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account Blocks'],
      summary: 'List account blocks',
      operationId: 'getApiV1ServerBlocklistAccounts',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/blocklist/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ServerBlocklistAccountsBody,
    response: { 200: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Account Blocks'],
      summary: 'Block an account',
      operationId: 'postApiV1ServerBlocklistAccounts',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/server/blocklist/accounts/:accountName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ServerBlocklistAccountsByAccountNameParams,
    response: { 201: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account Blocks'],
      summary: 'Unblock an account by its handle',
      operationId: 'deleteApiV1ServerBlocklistAccountsByAccountName',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/blocklist/servers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ServerBlocklistServersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Server Blocks'],
      summary: 'List server blocks',
      operationId: 'getApiV1ServerBlocklistServers',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/blocklist/servers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ServerBlocklistServersBody,
    response: { 204: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Server Blocks'],
      summary: 'Block a server',
      operationId: 'postApiV1ServerBlocklistServers',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/server/blocklist/servers/:host', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ServerBlocklistServersByHostParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Server Blocks'],
      summary: 'Unblock a server by its domain',
      operationId: 'deleteApiV1ServerBlocklistServersByHost',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ServerFollowersQuery,
    response: { 200: ApiModel.getApiV1ServerFollowersResponse200 },
    detail: {
      tags: ['Instance Follows'],
      summary: 'List instances following the server',
      operationId: 'getApiV1ServerFollowers',
    },
  })
  .delete('/api/v1/server/followers/:nameWithHost', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ServerFollowersByNameWithHostParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Remove or reject a follower to your server',
      operationId: 'deleteApiV1ServerFollowersByNameWithHost',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/followers/:nameWithHost/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ServerFollowersByNameWithHostAcceptParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Accept a pending follower to your server',
      operationId: 'postApiV1ServerFollowersByNameWithHostAccept',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/followers/:nameWithHost/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1ServerFollowersByNameWithHostRejectParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Reject a pending follower to your server',
      operationId: 'postApiV1ServerFollowersByNameWithHostReject',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/following', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ServerFollowingQuery,
    response: { 200: ApiModel.getApiV1ServerFollowingResponse200 },
    detail: {
      tags: ['Instance Follows'],
      summary: 'List instances followed by the server',
      operationId: 'getApiV1ServerFollowing',
    },
  })
  .post('/api/v1/server/following', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ServerFollowingBody,
    response: { 204: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Follow a list of actors (PeerTube instance, channel or account)',
      operationId: 'postApiV1ServerFollowing',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/server/following/:hostOrHandle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1ServerFollowingByHostOrHandleParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Unfollow an actor (PeerTube instance, channel or account)',
      operationId: 'deleteApiV1ServerFollowingByHostOrHandle',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/logs', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getInstanceLogsResponse200 },
    detail: {
      tags: ['Logs'],
      summary: 'Get instance logs',
      operationId: 'getInstanceLogs',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/logs/client', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendClientLog',
    response: { 204: t.Void() },
    detail: { tags: ['Logs'], summary: 'Send client log', operationId: 'sendClientLog' },
  })
  .get('/api/v1/server/redundancy/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMirroredVideosQuery,
    response: { 200: ApiModel.getMirroredVideosResponse200 },
    detail: {
      tags: ['Video Mirroring'],
      summary: 'List videos being mirrored',
      operationId: 'getMirroredVideos',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/redundancy/videos', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putMirroredVideoBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Video Mirroring'],
      summary: 'Mirror a video',
      operationId: 'putMirroredVideo',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/server/redundancy/videos/:redundancyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delMirroredVideoParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Mirroring'],
      summary: 'Delete a mirror done on a video',
      operationId: 'delMirroredVideo',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .put('/api/v1/server/redundancy/:host', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1ServerRedundancyByHostParams,
    body: ApiModel.putApiV1ServerRedundancyByHostBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Redundancy'],
      summary: 'Update a server redundancy policy',
      operationId: 'putApiV1ServerRedundancyByHost',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerStats' },
    detail: {
      tags: ['Stats'],
      summary: 'Get instance stats',
      description: 'Get instance public statistics. This endpoint is cached.',
      operationId: 'getInstanceStats',
    },
  })
  .get('/api/v1/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUsersQuery,
    response: { 200: ApiModel.getUsersResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'List users',
      operationId: 'getUsers',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddUser',
    response: { 200: 'AddUserResponse', 403: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Create a user',
      operationId: 'addUser',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/users/ask-send-verify-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.resendEmailToVerifyUserBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users', 'Register'],
      summary: 'Resend user verification link',
      operationId: 'resendEmailToVerifyUser',
    },
  })
  .get('/api/v1/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getUserInfoResponse200 },
    detail: {
      tags: ['My User'],
      summary: 'Get my user information',
      operationId: 'getUserInfo',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .put('/api/v1/users/me', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateMe',
    response: { 204: t.Void() },
    detail: {
      tags: ['My User'],
      summary: 'Update my user information',
      operationId: 'putUserInfo',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/abuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMyAbusesQuery,
    response: { 200: ApiModel.getMyAbusesResponse200 },
    detail: {
      tags: ['Abuses', 'My User'],
      summary: 'List my abuses',
      operationId: 'getMyAbuses',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/users/me/avatar', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['My User'],
      summary: 'Delete my avatar',
      operationId: 'deleteApiV1UsersMeAvatar',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/avatar/pick', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1UsersMeAvatarPickBody,
    response: { 200: ApiModel.postApiV1UsersMeAvatarPickResponse200, 413: t.Void() },
    detail: {
      tags: ['My User'],
      summary: 'Update my user avatar',
      operationId: 'postApiV1UsersMeAvatarPick',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/users/me/history/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersMeHistoryVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['My History'],
      summary: 'List watched videos history',
      operationId: 'getApiV1UsersMeHistoryVideos',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/history/videos/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1UsersMeHistoryVideosRemoveBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['My History'],
      summary: 'Clear video history',
      operationId: 'postApiV1UsersMeHistoryVideosRemove',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/users/me/history/videos/:videoId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1UsersMeHistoryVideosByVideoIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['My History'],
      summary: 'Delete history element',
      operationId: 'deleteApiV1UsersMeHistoryVideosByVideoId',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/users/me/notification-settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.putApiV1UsersMeNotificationSettingsBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['My Notifications'],
      summary: 'Update my notification settings',
      operationId: 'putApiV1UsersMeNotificationSettings',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/users/me/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersMeNotificationsQuery,
    response: { 200: 'NotificationListResponse' },
    detail: {
      tags: ['My Notifications'],
      summary: 'List my notifications',
      operationId: 'getApiV1UsersMeNotifications',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/notifications/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1UsersMeNotificationsReadBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['My Notifications'],
      summary: 'Mark notifications as read by their id',
      operationId: 'postApiV1UsersMeNotificationsRead',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/notifications/read-all', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['My Notifications'],
      summary: 'Mark all my notification as read',
      operationId: 'postApiV1UsersMeNotificationsReadAll',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/users/me/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersMeSubscriptionsQuery,
    response: { 200: 'VideoChannelList' },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Get my user subscriptions',
      operationId: 'getApiV1UsersMeSubscriptions',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .post('/api/v1/users/me/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1UsersMeSubscriptionsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Add subscription to my user',
      operationId: 'postApiV1UsersMeSubscriptions',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/subscriptions/exist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersMeSubscriptionsExistQuery,
    response: { 200: ApiModel.getApiV1UsersMeSubscriptionsExistResponse200 },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Get if subscriptions exist for my user',
      operationId: 'getApiV1UsersMeSubscriptionsExist',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/subscriptions/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersMeSubscriptionsVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['My Subscriptions', 'Videos'],
      summary: 'List videos of subscriptions of my user',
      operationId: 'getApiV1UsersMeSubscriptionsVideos',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/subscriptions/:subscriptionHandle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1UsersMeSubscriptionsBySubscriptionHandleParams,
    response: { 200: 'VideoChannel' },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Get subscription of my user',
      operationId: 'getApiV1UsersMeSubscriptionsBySubscriptionHandle',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .delete('/api/v1/users/me/subscriptions/:subscriptionHandle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1UsersMeSubscriptionsBySubscriptionHandleParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Delete subscription of my user',
      operationId: 'deleteApiV1UsersMeSubscriptionsBySubscriptionHandle',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/video-playlists/videos-exist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersMeVideoPlaylistsVideosExistQuery,
    response: { 200: ApiModel.getApiV1UsersMeVideoPlaylistsVideosExistResponse200 },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Check video exists in my playlists',
      operationId: 'getApiV1UsersMeVideoPlaylistsVideosExist',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/users/me/video-quota-used', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV1UsersMeVideoQuotaUsedResponse200 },
    detail: {
      tags: ['My User'],
      summary: 'Get my user used quota',
      operationId: 'getApiV1UsersMeVideoQuotaUsed',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersMeVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['My User', 'Videos'],
      summary: 'Get videos of my user',
      operationId: 'getApiV1UsersMeVideos',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/videos/imports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1UsersMeVideosImportsQuery,
    response: { 200: 'VideoImportsList' },
    detail: {
      tags: ['Videos', 'My User'],
      summary: 'Get video imports of my user',
      operationId: 'getApiV1UsersMeVideosImports',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/videos/:videoId/rating', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1UsersMeVideosByVideoIdRatingParams,
    response: { 200: 'GetMeVideoRating' },
    detail: {
      tags: ['My User', 'Video Rates'],
      summary: 'Get rate of my user for a video',
      operationId: 'getApiV1UsersMeVideosByVideoIdRating',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RegisterUser',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Register'],
      summary: 'Register a user',
      description: 'Signup has to be enabled and signup approval is not required',
      operationId: 'registerUser',
    },
  })
  .get('/api/v1/users/registrations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listRegistrationsQuery,
    response: { 200: ApiModel.listRegistrationsResponse200 },
    detail: {
      tags: ['Register'],
      summary: 'List registrations',
      operationId: 'listRegistrations',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/users/registrations/ask-send-verify-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.resendEmailToVerifyRegistrationBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Register'],
      summary: 'Resend verification link to registration email',
      operationId: 'resendEmailToVerifyRegistration',
    },
  })
  .post('/api/v1/users/registrations/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRegistrationRequest',
    response: { 200: 'UserRegistration', 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Register'],
      summary: 'Request registration',
      description: 'Signup has to be enabled and require approval on the instance',
      operationId: 'requestRegistration',
    },
  })
  .delete('/api/v1/users/registrations/:registrationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRegistrationParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Register'],
      summary: 'Delete registration',
      description:
        'Delete the registration entry. It will not remove the user associated with this registration (if any)',
      operationId: 'deleteRegistration',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/users/registrations/:registrationId/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.acceptRegistrationParams,
    body: 'UserRegistrationAcceptOrReject',
    response: { 204: t.Void() },
    detail: {
      tags: ['Register'],
      summary: 'Accept registration',
      operationId: 'acceptRegistration',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/users/registrations/:registrationId/reject', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.rejectRegistrationParams,
    body: 'UserRegistrationAcceptOrReject',
    response: { 204: t.Void() },
    detail: {
      tags: ['Register'],
      summary: 'Reject registration',
      operationId: 'rejectRegistration',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/users/registrations/:registrationId/verify-email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyRegistrationEmailParams,
    body: ApiModel.verifyRegistrationEmailBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Register'],
      summary: 'Verify a registration email',
      description:
        'Following a user registration request, the user will receive an email asking to click a link\ncontaining a secret.\n',
      operationId: 'verifyRegistrationEmail',
    },
  })
  .post('/api/v1/users/revoke-token', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Logout',
      description:
        'Revokes your access token and its associated refresh token, destroying your current session.',
      operationId: 'revokeOAuthToken',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/token', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.getOAuthTokenBody,
    response: { 200: ApiModel.getOAuthTokenResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Login',
      description:
        'With your [client id and secret](#operation/getOAuthClient), you can retrieve an access and refresh tokens.',
      operationId: 'getOAuthToken',
    },
  })
  .get('/api/v1/users/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserParams,
    query: ApiModel.getUserQuery,
    response: { 200: ApiModel.getUserResponse200 },
    detail: {
      tags: ['Users'],
      summary: 'Get a user',
      operationId: 'getUser',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/users/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putUserParams,
    body: 'UpdateUser',
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      operationId: 'putUser',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/users/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delUserParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      operationId: 'delUser',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/users/:id/two-factor/confirm-request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.confirmTwoFactorRequestParams,
    body: ApiModel.confirmTwoFactorRequestBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Confirm two factor auth',
      description: 'Confirm a two factor authentication request',
      operationId: 'confirmTwoFactorRequest',
    },
  })
  .post('/api/v1/users/:id/two-factor/disable', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.disableTwoFactorParams,
    body: ApiModel.disableTwoFactorBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Disable two factor auth',
      description: 'Disable two factor authentication of a user',
      operationId: 'disableTwoFactor',
    },
  })
  .post('/api/v1/users/:id/two-factor/request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requestTwoFactorParams,
    body: ApiModel.requestTwoFactorBody,
    response: { 200: ApiModel.requestTwoFactorResponse200, 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Request two factor auth',
      description: 'Request two factor authentication for a user',
      operationId: 'requestTwoFactor',
    },
  })
  .post('/api/v1/users/:id/verify-email', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.verifyUserParams,
    body: ApiModel.verifyUserBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users', 'Register'],
      summary: 'Verify a user',
      description:
        'Following a user registration, the new user will receive an email asking to click a link\ncontaining a secret.\nThis endpoint can also be used to verify a new email set in the user account.\n',
      operationId: 'verifyUser',
    },
  })
  .post('/api/v1/video-channel-syncs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VideoChannelSyncCreate',
    response: { 200: ApiModel.addVideoChannelSyncResponse200 },
    detail: {
      tags: ['Channels Sync'],
      summary: 'Create a synchronization for a video channel',
      operationId: 'addVideoChannelSync',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-channel-syncs/:channelSyncId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoChannelSyncParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Channels Sync'],
      summary: 'Delete a video channel synchronization',
      operationId: 'delVideoChannelSync',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channel-syncs/:channelSyncId/sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.triggerVideoChannelSyncParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Channels Sync'],
      summary:
        'Triggers the channel synchronization job, fetching all the videos from the remote channel',
      operationId: 'triggerVideoChannelSync',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVideoChannelsQuery,
    response: { 200: 'VideoChannelList' },
    detail: {
      tags: ['Video Channels'],
      summary: 'List video channels',
      operationId: 'getVideoChannels',
    },
  })
  .post('/api/v1/video-channels', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VideoChannelCreate',
    response: { 200: ApiModel.addVideoChannelResponse200 },
    detail: {
      tags: ['Video Channels'],
      summary: 'Create a video channel',
      operationId: 'addVideoChannel',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-channels/:channelHandle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoChannelParams,
    response: { 200: 'VideoChannel' },
    detail: {
      tags: ['Video Channels'],
      summary: 'Get a video channel',
      operationId: 'getVideoChannel',
    },
  })
  .put('/api/v1/video-channels/:channelHandle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putVideoChannelParams,
    body: 'VideoChannelUpdate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Channels'],
      summary: 'Update a video channel',
      operationId: 'putVideoChannel',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-channels/:channelHandle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoChannelParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Channels'],
      summary: 'Delete a video channel',
      operationId: 'delVideoChannel',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-channels/:channelHandle/avatar', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1VideoChannelsByChannelHandleAvatarParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Channels'],
      summary: 'Delete channel avatar',
      operationId: 'deleteApiV1VideoChannelsByChannelHandleAvatar',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/:channelHandle/avatar/pick', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideoChannelsByChannelHandleAvatarPickParams,
    body: ApiModel.postApiV1VideoChannelsByChannelHandleAvatarPickBody,
    response: {
      200: ApiModel.postApiV1VideoChannelsByChannelHandleAvatarPickResponse200,
      413: t.Void(),
    },
    detail: {
      tags: ['Video Channels'],
      summary: 'Update channel avatar',
      operationId: 'postApiV1VideoChannelsByChannelHandleAvatarPick',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-channels/:channelHandle/banner', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1VideoChannelsByChannelHandleBannerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Channels'],
      summary: 'Delete channel banner',
      operationId: 'deleteApiV1VideoChannelsByChannelHandleBanner',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/:channelHandle/banner/pick', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideoChannelsByChannelHandleBannerPickParams,
    body: ApiModel.postApiV1VideoChannelsByChannelHandleBannerPickBody,
    response: {
      200: ApiModel.postApiV1VideoChannelsByChannelHandleBannerPickResponse200,
      413: t.Void(),
    },
    detail: {
      tags: ['Video Channels'],
      summary: 'Update channel banner',
      operationId: 'postApiV1VideoChannelsByChannelHandleBannerPick',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-channels/:channelHandle/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoChannelFollowersParams,
    query: ApiModel.getVideoChannelFollowersQuery,
    response: { 200: ApiModel.getVideoChannelFollowersResponse200 },
    detail: {
      tags: ['Video Channels'],
      summary: 'List followers of a video channel',
      operationId: 'getVideoChannelFollowers',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/:channelHandle/import-videos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideoChannelsByChannelHandleImportVideosParams,
    body: 'ImportVideosInChannelCreate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Channels', 'Channels Sync'],
      summary: 'Import videos in channel',
      description: 'Import a remote channel/playlist videos into a channel',
      operationId: 'postApiV1VideoChannelsByChannelHandleImportVideos',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-channels/:channelHandle/video-playlists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideoChannelsByChannelHandleVideoPlaylistsParams,
    query: ApiModel.getApiV1VideoChannelsByChannelHandleVideoPlaylistsQuery,
    response: { 200: ApiModel.getApiV1VideoChannelsByChannelHandleVideoPlaylistsResponse200 },
    detail: {
      tags: ['Video Playlists', 'Video Channels'],
      summary: 'List playlists of a channel',
      operationId: 'getApiV1VideoChannelsByChannelHandleVideoPlaylists',
    },
  })
  .get('/api/v1/video-channels/:channelHandle/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoChannelVideosParams,
    query: ApiModel.getVideoChannelVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['Video', 'Video Channels'],
      summary: 'List videos of a video channel',
      operationId: 'getVideoChannelVideos',
    },
  })
  .get('/api/v1/video-playlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getPlaylistsQuery,
    response: { 200: ApiModel.getPlaylistsResponse200 },
    detail: {
      tags: ['Video Playlists'],
      summary: 'List video playlists',
      operationId: 'getPlaylists',
    },
  })
  .post('/api/v1/video-playlists', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.addPlaylistBody,
    response: { 200: ApiModel.addPlaylistResponse200 },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Create a video playlist',
      description: 'If the video playlist is set as public, `videoChannelId` is mandatory.',
      operationId: 'addPlaylist',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-playlists/privacies', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getPlaylistPrivacyPoliciesResponse200 },
    detail: {
      tags: ['Video Playlists'],
      summary: 'List available playlist privacy policies',
      operationId: 'getPlaylistPrivacyPolicies',
    },
  })
  .get('/api/v1/video-playlists/:playlistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideoPlaylistsByPlaylistIdParams,
    response: { 200: 'VideoPlaylist' },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Get a video playlist',
      operationId: 'getApiV1VideoPlaylistsByPlaylistId',
    },
  })
  .put('/api/v1/video-playlists/:playlistId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1VideoPlaylistsByPlaylistIdParams,
    body: ApiModel.putApiV1VideoPlaylistsByPlaylistIdBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Update a video playlist',
      description:
        'If the video playlist is set as public, the playlist must have a assigned channel.',
      operationId: 'putApiV1VideoPlaylistsByPlaylistId',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-playlists/:playlistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1VideoPlaylistsByPlaylistIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Delete a video playlist',
      operationId: 'deleteApiV1VideoPlaylistsByPlaylistId',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-playlists/:playlistId/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoPlaylistVideosParams,
    query: ApiModel.getVideoPlaylistVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['Videos', 'Video Playlists'],
      summary: 'List videos of a playlist',
      operationId: 'getVideoPlaylistVideos',
    },
  })
  .post('/api/v1/video-playlists/:playlistId/videos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addVideoPlaylistVideoParams,
    body: ApiModel.addVideoPlaylistVideoBody,
    response: { 200: ApiModel.addVideoPlaylistVideoResponse200 },
    detail: {
      tags: ['Videos', 'Video Playlists'],
      summary: 'Add a video in a playlist',
      operationId: 'addVideoPlaylistVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-playlists/:playlistId/videos/reorder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reorderVideoPlaylistParams,
    body: ApiModel.reorderVideoPlaylistBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Reorder a playlist',
      operationId: 'reorderVideoPlaylist',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/video-playlists/:playlistId/videos/:playlistElementId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putVideoPlaylistVideoParams,
    body: ApiModel.putVideoPlaylistVideoBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Update a playlist element',
      operationId: 'putVideoPlaylistVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-playlists/:playlistId/videos/:playlistElementId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoPlaylistVideoParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Delete an element from a playlist',
      operationId: 'delVideoPlaylistVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: { tags: ['Video'], summary: 'List videos', operationId: 'getVideos' },
  })
  .get('/api/v1/videos/blacklist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVideoBlocksQuery,
    response: { 200: ApiModel.getVideoBlocksResponse200 },
    detail: {
      tags: ['Video Blocks'],
      summary: 'List video blocks',
      operationId: 'getVideoBlocks',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .get('/api/v1/videos/categories', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getCategoriesResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'List available video categories',
      operationId: 'getCategories',
    },
  })
  .post('/api/v1/videos/imports', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.importVideoBody,
    response: { 200: 'VideoUploadResponse', 400: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Video Imports', 'Video Upload'],
      summary: 'Import a video',
      description:
        'Import a torrent or magnetURI or HTTP resource (if enabled by the instance administrator)',
      operationId: 'importVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/imports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1VideosImportsByIdParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Imports'],
      summary: 'Delete video import',
      description: 'Delete ended video import',
      operationId: 'deleteApiV1VideosImportsById',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/imports/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideosImportsByIdCancelParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Imports'],
      summary: 'Cancel video import',
      description: 'Cancel a pending video import',
      operationId: 'postApiV1VideosImportsByIdCancel',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/languages', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getLanguagesResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'List available video languages',
      operationId: 'getLanguages',
    },
  })
  .get('/api/v1/videos/licences', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getLicencesResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'List available video licences',
      operationId: 'getLicences',
    },
  })
  .post('/api/v1/videos/live', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.addLiveBody,
    response: { 200: 'VideoUploadResponse', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Live Videos', 'Video'],
      summary: 'Create a live',
      operationId: 'addLive',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/live/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLiveIdParams,
    response: { 200: 'LiveVideoResponse' },
    detail: {
      tags: ['Live Videos', 'Video'],
      summary: 'Get information about a live',
      operationId: 'getLiveId',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/videos/live/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateLiveIdParams,
    body: 'LiveVideoUpdate',
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Live Videos', 'Video'],
      summary: 'Update information about a live',
      operationId: 'updateLiveId',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/live/:id/sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideosLiveByIdSessionsParams,
    response: { 200: ApiModel.getApiV1VideosLiveByIdSessionsResponse200 },
    detail: {
      tags: ['Live Videos'],
      summary: 'List live sessions',
      description: 'List all sessions created in a particular live',
      operationId: 'getApiV1VideosLiveByIdSessions',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/ownership', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Video Ownership Change'],
      summary: 'List video ownership changes',
      operationId: 'getApiV1VideosOwnership',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/ownership/:id/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideosOwnershipByIdAcceptParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Ownership Change'],
      summary: 'Accept ownership change request',
      operationId: 'postApiV1VideosOwnershipByIdAccept',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/ownership/:id/refuse', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideosOwnershipByIdRefuseParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Ownership Change'],
      summary: 'Refuse ownership change request',
      operationId: 'postApiV1VideosOwnershipByIdRefuse',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/privacies', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getPrivacyPoliciesResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'List available video privacy policies',
      operationId: 'getPrivacyPolicies',
    },
  })
  .post('/api/v1/videos/upload', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.uploadLegacyBody,
    response: {
      200: 'VideoUploadResponse',
      403: t.Void(),
      408: t.Void(),
      413: t.Void(),
      415: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Video', 'Video Upload'],
      summary: 'Upload a video',
      description: 'Uses a single request to upload a video.',
      operationId: 'uploadLegacy',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/videos/upload-resumable', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ApiModel.uploadResumableQuery,
    headers: ApiModel.uploadResumableHeaders,
    body: ApiModel.uploadResumableBody,
    response: {
      200: 'VideoUploadResponse',
      308: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      422: t.Void(),
      429: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Video', 'Video Upload'],
      summary: 'Send chunk for the resumable upload of a video',
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the upload of a video',
      operationId: 'uploadResumable',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/upload-resumable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.uploadResumableInitHeaders,
    body: 'VideoUploadRequestResumable',
    response: { 200: t.Void(), 201: t.Void(), 413: t.Void(), 415: t.Void() },
    detail: {
      tags: ['Video', 'Video Upload'],
      summary: 'Initialize the resumable upload of a video',
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the upload of a video',
      operationId: 'uploadResumableInit',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/upload-resumable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.uploadResumableCancelQuery,
    headers: ApiModel.uploadResumableCancelHeaders,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video', 'Video Upload'],
      summary: 'Cancel the resumable upload of a video, deleting any data uploaded so far',
      description:
        'Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the upload of a video',
      operationId: 'uploadResumableCancel',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoParams,
    response: { 200: 'VideoDetails' },
    detail: { tags: ['Video'], summary: 'Get a video', operationId: 'getVideo' },
  })
  .put('/api/v1/videos/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putVideoParams,
    body: ApiModel.putVideoBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Update a video',
      operationId: 'putVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Delete a video',
      operationId: 'delVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:id/blacklist', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addVideoBlockParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Blocks'],
      summary: 'Block a video',
      operationId: 'addVideoBlock',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .delete('/api/v1/videos/:id/blacklist', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoBlockParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Blocks'],
      summary: 'Unblock a video by its id',
      operationId: 'delVideoBlock',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .get('/api/v1/videos/:id/captions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoCaptionsParams,
    response: { 200: ApiModel.getVideoCaptionsResponse200 },
    detail: {
      tags: ['Video Captions'],
      summary: 'List captions of a video',
      operationId: 'getVideoCaptions',
    },
  })
  .put('/api/v1/videos/:id/captions/:captionLanguage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addVideoCaptionParams,
    body: ApiModel.addVideoCaptionBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Captions'],
      summary: 'Add or replace a video caption',
      operationId: 'addVideoCaption',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .delete('/api/v1/videos/:id/captions/:captionLanguage', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoCaptionParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Captions'],
      summary: 'Delete a video caption',
      operationId: 'delVideoCaption',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/videos/:id/comment-threads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideosByIdCommentThreadsParams,
    query: ApiModel.getApiV1VideosByIdCommentThreadsQuery,
    response: { 200: 'CommentThreadResponse' },
    detail: {
      tags: ['Video Comments'],
      summary: 'List threads of a video',
      operationId: 'getApiV1VideosByIdCommentThreads',
    },
  })
  .post('/api/v1/videos/:id/comment-threads', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideosByIdCommentThreadsParams,
    body: ApiModel.postApiV1VideosByIdCommentThreadsBody,
    response: { 200: 'CommentThreadPostResponse', 404: t.Void() },
    detail: {
      tags: ['Video Comments'],
      summary: 'Create a thread',
      operationId: 'postApiV1VideosByIdCommentThreads',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:id/comment-threads/:threadId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideosByIdCommentThreadsByThreadIdParams,
    response: { 200: 'VideoCommentThreadTree' },
    detail: {
      tags: ['Video Comments'],
      summary: 'Get a thread',
      operationId: 'getApiV1VideosByIdCommentThreadsByThreadId',
    },
  })
  .post('/api/v1/videos/:id/comments/:commentId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideosByIdCommentsByCommentIdParams,
    body: ApiModel.postApiV1VideosByIdCommentsByCommentIdBody,
    response: { 200: 'CommentThreadPostResponse', 404: t.Void() },
    detail: {
      tags: ['Video Comments'],
      summary: 'Reply to a thread of a video',
      operationId: 'postApiV1VideosByIdCommentsByCommentId',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/:id/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1VideosByIdCommentsByCommentIdParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Video Comments'],
      summary: 'Delete a comment or a reply',
      operationId: 'deleteApiV1VideosByIdCommentsByCommentId',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:id/description', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoDescParams,
    response: { 200: ApiModel.getVideoDescResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'Get complete video description',
      operationId: 'getVideoDesc',
    },
  })
  .post('/api/v1/videos/:id/give-ownership', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideosByIdGiveOwnershipParams,
    body: ApiModel.postApiV1VideosByIdGiveOwnershipBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Ownership Change'],
      summary: 'Request ownership change',
      operationId: 'postApiV1VideosByIdGiveOwnership',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/:id/hls', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoHLSParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Files'],
      summary: 'Delete video HLS files',
      operationId: 'delVideoHLS',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/videos/:id/live-session', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideosByIdLiveSessionParams,
    response: { 200: 'LiveVideoSessionResponse' },
    detail: {
      tags: ['Live Videos'],
      summary: 'Get live session of a replay',
      description:
        'If the video is a replay of a live, you can find the associated live session using this endpoint',
      operationId: 'getApiV1VideosByIdLiveSession',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/videos/:id/rate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1VideosByIdRateParams,
    body: ApiModel.putApiV1VideosByIdRateBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Rates'],
      summary: 'Like/dislike a video',
      operationId: 'putApiV1VideosByIdRate',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:id/source', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoSourceParams,
    response: { 200: 'VideoSource' },
    detail: {
      tags: ['Video'],
      summary: 'Get video source file metadata',
      operationId: 'getVideoSource',
    },
  })
  .get('/api/v1/videos/:id/stats/overall', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideosByIdStatsOverallParams,
    query: ApiModel.getApiV1VideosByIdStatsOverallQuery,
    response: { 200: 'VideoStatsOverall' },
    detail: {
      tags: ['Video Stats'],
      summary: 'Get overall stats of a video',
      operationId: 'getApiV1VideosByIdStatsOverall',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:id/stats/retention', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideosByIdStatsRetentionParams,
    response: { 200: 'VideoStatsRetention' },
    detail: {
      tags: ['Video Stats'],
      summary: 'Get retention stats of a video',
      operationId: 'getApiV1VideosByIdStatsRetention',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:id/stats/timeseries/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiV1VideosByIdStatsTimeseriesByMetricParams,
    query: ApiModel.getApiV1VideosByIdStatsTimeseriesByMetricQuery,
    response: { 200: 'VideoStatsTimeserie' },
    detail: {
      tags: ['Video Stats'],
      summary: 'Get timeserie stats of a video',
      operationId: 'getApiV1VideosByIdStatsTimeseriesByMetric',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:id/studio/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1VideosByIdStudioEditParams,
    body: ApiModel.postApiV1VideosByIdStudioEditBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Transcoding', 'Video'],
      summary: 'Create a studio task',
      description: 'Create a task to edit a video  (cut, add intro/outro etc)',
      operationId: 'postApiV1VideosByIdStudioEdit',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:id/token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requestVideoTokenParams,
    response: { 200: 'VideoTokenResponse', 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Request video token',
      description:
        'Request special tokens that expire quickly to use them in some context (like accessing private static files)',
      operationId: 'requestVideoToken',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:id/transcoding', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createVideoTranscodingParams,
    body: ApiModel.createVideoTranscodingBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Transcoding'],
      summary: 'Create a transcoding job',
      operationId: 'createVideoTranscoding',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/videos/:id/views', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addViewParams,
    body: 'UserViewingVideo',
    response: { 204: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Notify user is watching a video',
      description:
        "Call this endpoint regularly (every 5-10 seconds for example) to notify the server the user is watching the video. After a while, PeerTube will increase video's viewers counter. If the user is authenticated, PeerTube will also store the current player time.",
      operationId: 'addView',
    },
  })
  .put('/api/v1/videos/:id/watching', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.putApiV1VideosByIdWatchingParams,
    body: 'UserViewingVideo',
    response: { 204: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Set watching progress of a video',
      description: 'This endpoint has been deprecated. Use `/videos/{id}/views` instead',
      operationId: 'putApiV1VideosByIdWatching',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/:id/webtorrent', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoWebTorrentParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Files'],
      summary: 'Delete video WebTorrent files',
      operationId: 'delVideoWebTorrent',
      security: [{ OAuth2: ['admin'] }],
    },
  })
