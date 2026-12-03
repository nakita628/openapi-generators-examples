import { Elysia, t } from 'elysia'
import {
  AbuseSchema,
  AbuseMessageSchema,
  AbusePredefinedReasonsSchema,
  AbuseStateConstantSchema,
  AbuseStateSetSchema,
  AccountSchema,
  AccountBlockSchema,
  AccountSummarySchema,
  ActorSchema,
  ActorImageSchema,
  ActorInfoSchema,
  AddUserSchema,
  AddUserResponseSchema,
  AddVideoPasswordsSchema,
  AuditLogSchema,
  AuditLogActionSchema,
  AuditLogEntityTypeSchema,
  AutoMuteListSchema,
  AutomaticTagAvailableSchema,
  BlockStatusSchema,
  BlocklistSubscriptionSchema,
  BlocklistSubscriptionSummarySchema,
  ChangeOwnershipSchema,
  ChangeOwnershipStateSchema,
  ChannelActivityListResponseSchema,
  CommentAutoTagPoliciesSchema,
  CommentThreadPostResponseSchema,
  CommentThreadResponseSchema,
  CustomHomepageSchema,
  FileRedundancyInformationSchema,
  FileStorageSchema,
  FollowSchema,
  GetMeVideoRatingSchema,
  ImportVideosInChannelCreateSchema,
  InstanceTranslationSchema,
  JobSchema,
  JobTypeSchema,
  LiveScheduleSchema,
  LiveVideoDVRWindowSchema,
  LiveVideoLatencyModeSchema,
  LiveVideoReplaySettingsSchema,
  LiveVideoResponseSchema,
  LiveVideoSessionResponseSchema,
  LiveVideoUpdateSchema,
  NSFWFlagSchema,
  NSFWPolicySchema,
  NewFeatureInfoTypeSchema,
  NotificationSchema,
  NotificationListResponseSchema,
  NotificationSettingValueSchema,
  NotificationTypeSchema,
  OAuthClientSchema,
  OAuthTokenPasswordSchema,
  OAuthTokenRefreshTokenSchema,
  PlaybackMetricCreateSchema,
  PlayerChannelSettingsSchema,
  PlayerChannelSettingsUpdateSchema,
  PlayerThemeChannelSettingSchema,
  PlayerThemeVideoSettingSchema,
  PlayerVideoSettingsSchema,
  PlayerVideoSettingsUpdateSchema,
  PluginSchema,
  PluginResponseSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  RequestTwoFactorResponseSchema,
  RunnerSchema,
  RunnerJobSchema,
  RunnerJobAdminSchema,
  RunnerJobPayloadSchema,
  RunnerJobStateSchema,
  RunnerJobStateConstantSchema,
  RunnerJobTypeSchema,
  RunnerRegistrationTokenSchema,
  RunnerVersionSchema,
  SendClientLogSchema,
  ServerBlockSchema,
  ServerConfigSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  ServerErrorSchema,
  ServerStatsSchema,
  StoryboardSchema,
  ThumbnailSchema,
  TokenSessionSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UpdateUserSchema,
  UserSchema,
  UserAdminFlagsSchema,
  UserExportStateSchema,
  UserImportResumableSchema,
  UserImportStateSchema,
  UserNotificationSettingsSchema,
  UserRegistrationSchema,
  UserRegistrationAcceptOrRejectSchema,
  UserRegistrationRequestSchema,
  UserRegistrationStateSchema,
  UserRoleSchema,
  UserViewingVideoSchema,
  UserWithStatsSchema,
  VideoSchema,
  VideoAIUsageConstantSchema,
  VideoAIUsageSetSchema,
  VideoAutoTagPoliciesSchema,
  VideoBlacklistSchema,
  VideoBlacklistCreateSchema,
  VideoBlacklistUpdateSchema,
  VideoCaptionSchema,
  VideoCategorySetSchema,
  VideoChannelSchema,
  VideoChannelActivityActionSchema,
  VideoChannelActivityTargetSchema,
  VideoChannelCollaboratorSchema,
  VideoChannelCollaboratorStateSchema,
  VideoChannelCreateSchema,
  VideoChannelEditSchema,
  VideoChannelListSchema,
  VideoChannelSummarySchema,
  VideoChannelSyncSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelSyncListSchema,
  VideoChannelUpdateSchema,
  VideoChaptersSchema,
  VideoCommentSchema,
  VideoCommentForOwnerOrAdminSchema,
  VideoCommentThreadTreeSchema,
  VideoCommentsPolicyConstantSchema,
  VideoCommentsPolicySetSchema,
  VideoCommercialContentConstantSchema,
  VideoCommercialContentSetSchema,
  VideoConstantNumberCategorySchema,
  VideoConstantNumberLicenceSchema,
  VideoConstantStringLanguageSchema,
  VideoDetailsSchema,
  VideoEmbedPrivacySchema,
  VideoFileSchema,
  VideoImportSchema,
  VideoImportStateConstantSchema,
  VideoImportsListSchema,
  VideoInfoSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoListResponseSchema,
  VideoPasswordSchema,
  VideoPasswordListSchema,
  VideoPlaylistSchema,
  VideoPlaylistPrivacyConstantSchema,
  VideoPlaylistPrivacySetSchema,
  VideoPlaylistTypeConstantSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacyConstantSchema,
  VideoPrivacySetSchema,
  VideoRatingSchema,
  VideoRecommendationScopeConstantSchema,
  VideoRecommendationScopeSetSchema,
  VideoRedundancySchema,
  VideoReplaceSourceRequestResumableSchema,
  VideoResolutionConstantSchema,
  VideoResolutionSetSchema,
  VideoScheduledUpdateSchema,
  VideoSourceSchema,
  VideoStateConstantSchema,
  VideoStatsOverallSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  VideoStatsUserAgentSchema,
  VideoStatsUserAgentDeviceSchema,
  VideoStreamingPlaylistsSchema,
  VideoStreamingPlaylistsHLSSchema,
  VideoSummarySchema,
  VideoTokenResponseSchema,
  VideoUploadRequestCommonSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
  WatchedWordsListsSchema,
  WatchedWordsSubscriptionSchema,
  CurrentPasswordSchema,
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
    AccountBlock: AccountBlockSchema,
    AccountSummary: AccountSummarySchema,
    Actor: ActorSchema,
    ActorImage: ActorImageSchema,
    ActorInfo: ActorInfoSchema,
    AddUser: AddUserSchema,
    AddUserResponse: AddUserResponseSchema,
    AddVideoPasswords: AddVideoPasswordsSchema,
    AuditLog: AuditLogSchema,
    AuditLogAction: AuditLogActionSchema,
    AuditLogEntityType: AuditLogEntityTypeSchema,
    AutoMuteList: AutoMuteListSchema,
    AutomaticTagAvailable: AutomaticTagAvailableSchema,
    BlockStatus: BlockStatusSchema,
    BlocklistSubscription: BlocklistSubscriptionSchema,
    BlocklistSubscriptionSummary: BlocklistSubscriptionSummarySchema,
    ChangeOwnership: ChangeOwnershipSchema,
    ChangeOwnershipState: ChangeOwnershipStateSchema,
    ChannelActivityListResponse: ChannelActivityListResponseSchema,
    CommentAutoTagPolicies: CommentAutoTagPoliciesSchema,
    CommentThreadPostResponse: CommentThreadPostResponseSchema,
    CommentThreadResponse: CommentThreadResponseSchema,
    CustomHomepage: CustomHomepageSchema,
    FileRedundancyInformation: FileRedundancyInformationSchema,
    FileStorage: FileStorageSchema,
    Follow: FollowSchema,
    GetMeVideoRating: GetMeVideoRatingSchema,
    ImportVideosInChannelCreate: ImportVideosInChannelCreateSchema,
    InstanceTranslation: InstanceTranslationSchema,
    Job: JobSchema,
    JobType: JobTypeSchema,
    LiveSchedule: LiveScheduleSchema,
    LiveVideoDVRWindow: LiveVideoDVRWindowSchema,
    LiveVideoLatencyMode: LiveVideoLatencyModeSchema,
    LiveVideoReplaySettings: LiveVideoReplaySettingsSchema,
    LiveVideoResponse: LiveVideoResponseSchema,
    LiveVideoSessionResponse: LiveVideoSessionResponseSchema,
    LiveVideoUpdate: LiveVideoUpdateSchema,
    NSFWFlag: NSFWFlagSchema,
    NSFWPolicy: NSFWPolicySchema,
    NewFeatureInfoType: NewFeatureInfoTypeSchema,
    Notification: NotificationSchema,
    NotificationListResponse: NotificationListResponseSchema,
    NotificationSettingValue: NotificationSettingValueSchema,
    NotificationType: NotificationTypeSchema,
    OAuthClient: OAuthClientSchema,
    OAuthTokenPassword: OAuthTokenPasswordSchema,
    OAuthTokenRefreshToken: OAuthTokenRefreshTokenSchema,
    PlaybackMetricCreate: PlaybackMetricCreateSchema,
    PlayerChannelSettings: PlayerChannelSettingsSchema,
    PlayerChannelSettingsUpdate: PlayerChannelSettingsUpdateSchema,
    PlayerThemeChannelSetting: PlayerThemeChannelSettingSchema,
    PlayerThemeVideoSetting: PlayerThemeVideoSettingSchema,
    PlayerVideoSettings: PlayerVideoSettingsSchema,
    PlayerVideoSettingsUpdate: PlayerVideoSettingsUpdateSchema,
    Plugin: PluginSchema,
    PluginResponse: PluginResponseSchema,
    PredefinedAbuseReasons: PredefinedAbuseReasonsSchema,
    RegisterUser: RegisterUserSchema,
    RequestTwoFactorResponse: RequestTwoFactorResponseSchema,
    Runner: RunnerSchema,
    RunnerJob: RunnerJobSchema,
    RunnerJobAdmin: RunnerJobAdminSchema,
    RunnerJobPayload: RunnerJobPayloadSchema,
    RunnerJobState: RunnerJobStateSchema,
    RunnerJobStateConstant: RunnerJobStateConstantSchema,
    RunnerJobType: RunnerJobTypeSchema,
    RunnerRegistrationToken: RunnerRegistrationTokenSchema,
    RunnerVersion: RunnerVersionSchema,
    SendClientLog: SendClientLogSchema,
    ServerBlock: ServerBlockSchema,
    ServerConfig: ServerConfigSchema,
    ServerConfigAbout: ServerConfigAboutSchema,
    ServerConfigCustom: ServerConfigCustomSchema,
    ServerError: ServerErrorSchema,
    ServerStats: ServerStatsSchema,
    Storyboard: StoryboardSchema,
    Thumbnail: ThumbnailSchema,
    TokenSession: TokenSessionSchema,
    UUIDv4: UUIDv4Schema,
    UpdateMe: UpdateMeSchema,
    UpdateUser: UpdateUserSchema,
    User: UserSchema,
    UserAdminFlags: UserAdminFlagsSchema,
    UserExportState: UserExportStateSchema,
    UserImportResumable: UserImportResumableSchema,
    UserImportState: UserImportStateSchema,
    UserNotificationSettings: UserNotificationSettingsSchema,
    UserRegistration: UserRegistrationSchema,
    UserRegistrationAcceptOrReject: UserRegistrationAcceptOrRejectSchema,
    UserRegistrationRequest: UserRegistrationRequestSchema,
    UserRegistrationState: UserRegistrationStateSchema,
    UserRole: UserRoleSchema,
    UserViewingVideo: UserViewingVideoSchema,
    UserWithStats: UserWithStatsSchema,
    Video: VideoSchema,
    VideoAIUsageConstant: VideoAIUsageConstantSchema,
    VideoAIUsageSet: VideoAIUsageSetSchema,
    VideoAutoTagPolicies: VideoAutoTagPoliciesSchema,
    VideoBlacklist: VideoBlacklistSchema,
    VideoBlacklistCreate: VideoBlacklistCreateSchema,
    VideoBlacklistUpdate: VideoBlacklistUpdateSchema,
    VideoCaption: VideoCaptionSchema,
    VideoCategorySet: VideoCategorySetSchema,
    VideoChannel: VideoChannelSchema,
    VideoChannelActivityAction: VideoChannelActivityActionSchema,
    VideoChannelActivityTarget: VideoChannelActivityTargetSchema,
    VideoChannelCollaborator: VideoChannelCollaboratorSchema,
    VideoChannelCollaboratorState: VideoChannelCollaboratorStateSchema,
    VideoChannelCreate: VideoChannelCreateSchema,
    VideoChannelEdit: VideoChannelEditSchema,
    VideoChannelList: VideoChannelListSchema,
    VideoChannelSummary: VideoChannelSummarySchema,
    VideoChannelSync: VideoChannelSyncSchema,
    VideoChannelSyncCreate: VideoChannelSyncCreateSchema,
    VideoChannelSyncList: VideoChannelSyncListSchema,
    VideoChannelUpdate: VideoChannelUpdateSchema,
    VideoChapters: VideoChaptersSchema,
    VideoComment: VideoCommentSchema,
    VideoCommentForOwnerOrAdmin: VideoCommentForOwnerOrAdminSchema,
    VideoCommentThreadTree: VideoCommentThreadTreeSchema,
    VideoCommentsPolicyConstant: VideoCommentsPolicyConstantSchema,
    VideoCommentsPolicySet: VideoCommentsPolicySetSchema,
    VideoCommercialContentConstant: VideoCommercialContentConstantSchema,
    VideoCommercialContentSet: VideoCommercialContentSetSchema,
    VideoConstantNumberCategory: VideoConstantNumberCategorySchema,
    VideoConstantNumberLicence: VideoConstantNumberLicenceSchema,
    VideoConstantStringLanguage: VideoConstantStringLanguageSchema,
    VideoDetails: VideoDetailsSchema,
    VideoEmbedPrivacy: VideoEmbedPrivacySchema,
    VideoFile: VideoFileSchema,
    VideoImport: VideoImportSchema,
    VideoImportStateConstant: VideoImportStateConstantSchema,
    VideoImportsList: VideoImportsListSchema,
    VideoInfo: VideoInfoSchema,
    VideoLanguageSet: VideoLanguageSetSchema,
    VideoLicenceSet: VideoLicenceSetSchema,
    VideoListResponse: VideoListResponseSchema,
    VideoPassword: VideoPasswordSchema,
    VideoPasswordList: VideoPasswordListSchema,
    VideoPlaylist: VideoPlaylistSchema,
    VideoPlaylistPrivacyConstant: VideoPlaylistPrivacyConstantSchema,
    VideoPlaylistPrivacySet: VideoPlaylistPrivacySetSchema,
    VideoPlaylistTypeConstant: VideoPlaylistTypeConstantSchema,
    VideoPlaylistTypeSet: VideoPlaylistTypeSetSchema,
    VideoPrivacyConstant: VideoPrivacyConstantSchema,
    VideoPrivacySet: VideoPrivacySetSchema,
    VideoRating: VideoRatingSchema,
    VideoRecommendationScopeConstant: VideoRecommendationScopeConstantSchema,
    VideoRecommendationScopeSet: VideoRecommendationScopeSetSchema,
    VideoRedundancy: VideoRedundancySchema,
    VideoReplaceSourceRequestResumable: VideoReplaceSourceRequestResumableSchema,
    VideoResolutionConstant: VideoResolutionConstantSchema,
    VideoResolutionSet: VideoResolutionSetSchema,
    VideoScheduledUpdate: VideoScheduledUpdateSchema,
    VideoSource: VideoSourceSchema,
    VideoStateConstant: VideoStateConstantSchema,
    VideoStatsOverall: VideoStatsOverallSchema,
    VideoStatsRetention: VideoStatsRetentionSchema,
    VideoStatsTimeserie: VideoStatsTimeserieSchema,
    VideoStatsUserAgent: VideoStatsUserAgentSchema,
    VideoStatsUserAgentDevice: VideoStatsUserAgentDeviceSchema,
    VideoStreamingPlaylists: VideoStreamingPlaylistsSchema,
    VideoStreamingPlaylistsHLS: VideoStreamingPlaylistsHLSSchema,
    VideoSummary: VideoSummarySchema,
    VideoTokenResponse: VideoTokenResponseSchema,
    VideoUploadRequestCommon: VideoUploadRequestCommonSchema,
    VideoUploadRequestResumable: VideoUploadRequestResumableSchema,
    VideoUploadResponse: VideoUploadResponseSchema,
    WatchedWordsLists: WatchedWordsListsSchema,
    WatchedWordsSubscription: WatchedWordsSubscriptionSchema,
    CurrentPassword: CurrentPasswordSchema,
    Id: IdSchema,
    Password: PasswordSchema,
    ShortUUID: ShortUUIDSchema,
    Username: UsernameSchema,
    UsernameChannel: UsernameChannelSchema,
  })
  .get('/api/v1/accounts/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountParams,
    response: { 200: 'Account', 404: t.Void() },
    detail: { tags: ['Accounts'], summary: 'Get an account', operationId: 'getAccount' },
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
  .get('/api/v1/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAccountsQuery,
    response: { 200: ApiModel.getAccountsResponse200 },
    detail: { tags: ['Accounts'], summary: 'List accounts', operationId: 'getAccounts' },
  })
  .get('/api/v1/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerConfig' },
    detail: {
      tags: ['Config'],
      summary: 'Get instance public configuration',
      operationId: 'getConfig',
    },
  })
  .get('/api/v1/config/about', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getAboutHeaders,
    response: { 200: 'ServerConfigAbout' },
    detail: {
      tags: ['Config'],
      summary: 'Get instance "About" information',
      description:
        'Translatable information is returned in the language of the request, using the `x-peertube-language` header\nor the `Accept-Language` header. If the instance has no translation for this language, the default information is returned.\n',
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
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Set instance runtime configuration',
      description:
        'Changing `instance.customizations.javascript` or `instance.customizations.css` requires a [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation): set `currentPassword` at the root of the request body.\n',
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
  .post('/api/v1/config/instance-banner/pick', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateInstanceBannerBody,
    response: { 204: t.Void(), 413: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Update instance banner',
      operationId: 'updateInstanceBanner',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/config/instance-banner', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Delete instance banner',
      operationId: 'deleteInstanceBanner',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/config/instance-avatar/pick', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateInstanceAvatarBody,
    response: { 204: t.Void(), 413: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Update instance avatar',
      operationId: 'updateInstanceAvatar',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/config/instance-avatar', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Delete instance avatar',
      operationId: 'deleteInstanceAvatar',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/config/instance-logo/:logoType/pick', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateInstanceLogoParams,
    body: ApiModel.updateInstanceLogoBody,
    response: { 204: t.Void(), 413: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Update instance logo',
      operationId: 'updateInstanceLogo',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/config/instance-logo/:logoType', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteInstanceLogoParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Config'],
      summary: 'Delete instance logo',
      operationId: 'deleteInstanceLogo',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/custom-pages/homepage/instance', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CustomHomepage', 404: t.Void() },
    detail: {
      tags: ['Homepage'],
      summary: 'Get instance custom homepage',
      operationId: 'getInstanceHomepage',
    },
  })
  .put('/api/v1/custom-pages/homepage/instance', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateInstanceHomepageBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Homepage'],
      summary: 'Set instance custom homepage',
      operationId: 'updateInstanceHomepage',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/jobs/pause', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.pauseJobQueueBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Job'],
      summary: 'Pause job queue',
      operationId: 'pauseJobQueue',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/jobs/resume', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.resumeJobQueueBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Job'],
      summary: 'Resume job queue',
      operationId: 'resumeJobQueue',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/jobs/:jobType', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .post('/api/v1/jobs/:jobType/:jobId/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cancelJobParams,
    response: { 204: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Job'],
      summary: 'Cancel a job',
      description:
        'Abort a running job and its underlying ffmpeg/child process. Only active jobs that support cancellation can be cancelled.',
      operationId: 'cancelJob',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listInstanceFollowersQuery,
    response: { 200: ApiModel.listInstanceFollowersResponse200 },
    detail: {
      tags: ['Instance Follows'],
      summary: 'List instances following the server',
      operationId: 'listInstanceFollowers',
    },
  })
  .delete('/api/v1/server/followers/:handle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeInstanceFollowerParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Remove or reject a follower to your server',
      operationId: 'removeInstanceFollower',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/followers/:handle/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.rejectInstanceFollowerParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Reject a pending follower to your server',
      operationId: 'rejectInstanceFollower',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/followers/:handle/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.acceptInstanceFollowerParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Accept a pending follower to your server',
      operationId: 'acceptInstanceFollower',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/following', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listInstanceFollowingQuery,
    response: { 200: ApiModel.listInstanceFollowingResponse200 },
    detail: {
      tags: ['Instance Follows'],
      summary: 'List instances followed by the server',
      operationId: 'listInstanceFollowing',
    },
  })
  .post('/api/v1/server/following', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.followActorsBody,
    response: { 204: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Follow a list of actors (PeerTube instance, channel or account)',
      operationId: 'followActors',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/server/following/:hostOrHandle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unfollowActorParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Follows'],
      summary: 'Unfollow an actor (PeerTube instance, channel or account)',
      operationId: 'unfollowActor',
      security: [{ OAuth2: ['admin'] }],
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
  .get('/api/v1/users/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .put('/api/v1/users/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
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
  .delete('/api/v1/users/:userId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delUserParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      operationId: 'delUser',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/users/:userId/block', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.blockUserParams,
    body: ApiModel.blockUserBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Block a user',
      description: 'Prevent a user from logging in and interacting with the instance',
      operationId: 'blockUser',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/users/:userId/unblock', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unblockUserParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Unblock a user',
      description: 'Allow a previously blocked user to login and interact with the instance',
      operationId: 'unblockUser',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/oauth-clients/local', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OAuthClient' },
    detail: {
      tags: ['Session'],
      summary: 'Login prerequisite',
      description:
        'You need to retrieve a client id and secret before [logging in](https://docs.joinpeertube.org/api-rest-reference/api/operations/getoauthtoken.html).',
      operationId: 'getOAuthClient',
    },
  })
  .post('/api/v1/users/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getOAuthTokenHeaders,
    body: ApiModel.getOAuthTokenBody,
    response: { 200: ApiModel.getOAuthTokenResponse200, 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Login',
      description:
        'With your [client id and secret](https://docs.joinpeertube.org/api-rest-reference/api/operations/getoauthclient.html), you can retrieve an access and refresh tokens.',
      operationId: 'getOAuthToken',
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
  .get('/api/v1/users/:userId/token-sessions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listUserTokenSessionsParams,
    response: { 200: ApiModel.listUserTokenSessionsResponse200 },
    detail: {
      tags: ['Session'],
      summary: 'List token sessions',
      operationId: 'listUserTokenSessions',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/:userId/token-sessions/:tokenSessionId/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.revokeUserTokenSessionParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Session'],
      summary: 'Revoke a token session',
      operationId: 'revokeUserTokenSession',
      security: [{ OAuth2: [] }],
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
  .post('/api/v1/users/registrations/ask-send-verify-email', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.resendEmailToVerifyRegistrationBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Register'],
      summary: 'Resend verification link to registration request email',
      operationId: 'resendEmailToVerifyRegistration',
    },
  })
  .post('/api/v1/users/:userId/verify-email', ({ params, body }) => { throw new Error('Not implemented') }, {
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
  .post('/api/v1/users/ask-reset-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.askResetPasswordBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Ask to reset password',
      description: 'An email containing a reset password link',
      operationId: 'askResetPassword',
    },
  })
  .post('/api/v1/users/:userId/reset-password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.resetPasswordParams,
    body: ApiModel.resetPasswordBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: { tags: ['Users'], summary: 'Reset password', operationId: 'resetPassword' },
  })
  .post('/api/v1/users/:userId/two-factor/request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requestTwoFactorParams,
    body: ApiModel.requestTwoFactorBody,
    response: {
      200: ApiModel.requestTwoFactorResponse200,
      403: t.Void(),
      404: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Users'],
      summary: 'Request two factor auth',
      description: 'Request two factor authentication for a user',
      operationId: 'requestTwoFactor',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/:userId/two-factor/confirm-request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.confirmTwoFactorRequestParams,
    body: ApiModel.confirmTwoFactorRequestBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Confirm two factor auth',
      description: 'Confirm a two factor authentication request',
      operationId: 'confirmTwoFactorRequest',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/:userId/two-factor/disable', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.disableTwoFactorParams,
    body: ApiModel.disableTwoFactorBody,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Disable two factor auth',
      description: 'Disable two factor authentication of a user',
      operationId: 'disableTwoFactor',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/users/:userId/imports/import-resumable', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.userImportResumableParams,
    query: ApiModel.userImportResumableQuery,
    headers: ApiModel.userImportResumableHeaders,
    body: ApiModel.userImportResumableBody,
    response: { 204: t.Void(), 308: t.Void(), 400: t.Void(), 503: t.Void() },
    detail: {
      tags: ['User Imports'],
      summary: 'Send chunk for the resumable user import',
      description:
        '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the import of the archive',
      operationId: 'userImportResumable',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/:userId/imports/import-resumable', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.userImportResumableInitParams,
    headers: ApiModel.userImportResumableInitHeaders,
    body: 'UserImportResumable',
    response: { 201: t.Void() },
    detail: {
      tags: ['User Imports'],
      summary: 'Initialize the resumable user import',
      description:
        '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the import of the archive',
      operationId: 'userImportResumableInit',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/users/:userId/imports/import-resumable', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.userImportResumableCancelParams,
    query: ApiModel.userImportResumableCancelQuery,
    headers: ApiModel.userImportResumableCancelHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['User Imports'],
      summary: 'Cancel the resumable user import',
      description:
        '**PeerTube >= 6.1** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the resumable user import',
      operationId: 'userImportResumableCancel',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/users/:userId/imports/latest', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getLatestUserImportParams,
    response: { 200: ApiModel.getLatestUserImportResponse200 },
    detail: {
      tags: ['User Imports'],
      summary: 'Get latest user import',
      description: '**PeerTube >= 6.1**',
      operationId: 'getLatestUserImport',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/:userId/exports/request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requestUserExportParams,
    body: ApiModel.requestUserExportBody,
    response: { 200: ApiModel.requestUserExportResponse200 },
    detail: {
      tags: ['User Exports'],
      summary: 'Request user export',
      description: 'Request an archive of user data. An email is sent when the archive is ready.',
      operationId: 'requestUserExport',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/users/:userId/exports', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listUserExportsParams,
    response: { 200: ApiModel.listUserExportsResponse200 },
    detail: {
      tags: ['User Exports'],
      summary: 'List user exports',
      description: '**PeerTube >= 6.1**',
      operationId: 'listUserExports',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/users/:userId/exports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserExportParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['User Exports'],
      summary: 'Delete a user export',
      description: '**PeerTube >= 6.1**',
      operationId: 'deleteUserExport',
      security: [{ OAuth2: [] }],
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
  .delete('/api/v1/users/me', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['My User'],
      summary: 'Delete my account',
      description: "Delete the authenticated user's account and all associated data",
      operationId: 'deleteMe',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/videos/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listMyVideosCommentsQuery,
    response: { 200: ApiModel.listMyVideosCommentsResponse200 },
    detail: {
      tags: ['Video Comments'],
      summary: "List comments on user's videos",
      description: '**PeerTube >= 6.2**',
      operationId: 'listMyVideosComments',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/users/me/videos/imports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMyVideoImportsQuery,
    response: { 200: 'VideoImportsList' },
    detail: {
      tags: ['Videos', 'My User'],
      summary: 'Get video imports of my user',
      operationId: 'getMyVideoImports',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/video-quota-used', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getMyVideoQuotaUsedResponse200 },
    detail: {
      tags: ['My User'],
      summary: 'Get my user used quota',
      operationId: 'getMyVideoQuotaUsed',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/videos/:videoIdOrUUID/rating', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMyVideoRatingParams,
    response: { 200: 'GetMeVideoRating' },
    detail: {
      tags: ['My User', 'Video Rates'],
      summary: 'Get rate of my user for a video',
      operationId: 'getMyVideoRating',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/users/me/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listMyVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['My User', 'Videos'],
      summary: 'List videos of my user',
      operationId: 'listMyVideos',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listMySubscriptionsQuery,
    response: { 200: 'VideoChannelList' },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'List my user subscriptions',
      operationId: 'listMySubscriptions',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .post('/api/v1/users/me/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.addMySubscriptionBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Add subscription to my user',
      operationId: 'addMySubscription',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/subscriptions/exist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMySubscriptionsExistQuery,
    response: { 200: ApiModel.getMySubscriptionsExistResponse200 },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Get if subscriptions exist for my user',
      operationId: 'getMySubscriptionsExist',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/subscriptions/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listMySubscriptionsVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['My Subscriptions', 'Videos'],
      summary: 'List videos of subscriptions of my user',
      operationId: 'listMySubscriptionsVideos',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/subscriptions/:subscriptionHandle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getMySubscriptionParams,
    response: { 200: 'VideoChannel' },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Get subscription of my user',
      operationId: 'getMySubscription',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .delete('/api/v1/users/me/subscriptions/:subscriptionHandle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMySubscriptionParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['My Subscriptions'],
      summary: 'Delete subscription of my user',
      operationId: 'deleteMySubscription',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/notifications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listMyNotificationsQuery,
    response: { 200: 'NotificationListResponse' },
    detail: {
      tags: ['My Notifications'],
      summary: 'List my notifications',
      operationId: 'listMyNotifications',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/notifications/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.markMyNotificationsAsReadBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['My Notifications'],
      summary: 'Mark notifications as read by their id',
      operationId: 'markMyNotificationsAsRead',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/notifications/read-all', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['My Notifications'],
      summary: 'Mark all my notification as read',
      operationId: 'markAllMyNotificationsAsRead',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/users/me/notification-settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserNotificationSettings',
    response: { 204: t.Void() },
    detail: {
      tags: ['My Notifications'],
      summary: 'Update my notification settings',
      operationId: 'updateMyNotificationSettings',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/new-feature-info/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.markMyNewFeatureInfoAsReadBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['My User'],
      summary: 'Mark feature info as read',
      description: '**PeerTube >= v8.0.0',
      operationId: 'markMyNewFeatureInfoAsRead',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/history/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listMyVideoHistoryQuery,
    response: { 200: 'VideoListResponse' },
    detail: {
      tags: ['My History'],
      summary: 'List watched videos history',
      operationId: 'listMyVideoHistory',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/users/me/history/videos/:videoIdOrUUID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteMyVideoHistoryElementParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['My History'],
      summary: 'Delete history element',
      operationId: 'deleteMyVideoHistoryElement',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/history/videos/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.clearMyVideoHistoryBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['My History'],
      summary: 'Clear video history',
      operationId: 'clearMyVideoHistory',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/me/avatar/pick', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateMyAvatarBody,
    response: { 200: ApiModel.updateMyAvatarResponse200, 413: t.Void() },
    detail: {
      tags: ['My User'],
      summary: 'Update my user avatar',
      operationId: 'updateMyAvatar',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/users/me/avatar', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['My User'],
      summary: 'Delete my avatar',
      operationId: 'deleteMyAvatar',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/users/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.registerUserBody,
    response: {
      200: ApiModel.registerUserResponse200,
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Register'],
      summary: 'Register a user',
      description:
        'Signup has to be enabled and signup approval is not required.\n\nA plugin can still require approval for this registration: the user is not created, a registration request is created instead\nand returned with a `pending` state. If no `registrationReason` is provided, a default one is used.\n',
      operationId: 'registerUser',
    },
  })
  .post('/api/v1/users/registrations/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserRegistrationRequest',
    response: {
      200: ApiModel.requestRegistrationResponse200,
      400: t.Void(),
      403: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Register'],
      summary: 'Request registration',
      description: 'Signup has to be enabled and require approval on the instance',
      operationId: 'requestRegistration',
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
  .get('/api/v1/videos/ownership', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listVideoOwnershipChangesQuery,
    response: { 200: ApiModel.listVideoOwnershipChangesResponse200, 401: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'List video ownership changes',
      description:
        'List ownership change requests received by the authenticated user and requests sent by a channel managed by the authenticated user',
      operationId: 'listVideoOwnershipChanges',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/ownership/:id/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.acceptVideoOwnershipChangeParams,
    body: ApiModel.acceptVideoOwnershipChangeBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 413: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'Accept ownership change request',
      operationId: 'acceptVideoOwnershipChange',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/ownership/:id/refuse', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.refuseVideoOwnershipChangeParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'Refuse ownership change request',
      operationId: 'refuseVideoOwnershipChange',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/ownership/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVideoOwnershipChangeParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'Delete ownership change request',
      description:
        'Delete an ownership change request. Only users who can manage the video can delete the request.',
      operationId: 'deleteVideoOwnershipChange',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/ownership', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOwnershipChangesOfVideoParams,
    query: ApiModel.listOwnershipChangesOfVideoQuery,
    response: {
      200: ApiModel.listOwnershipChangesOfVideoResponse200,
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Ownership Change'],
      summary: 'List ownership change requests for a video',
      description:
        'List all ownership change requests for a specific video. The authenticated user must be able to manage the video.',
      operationId: 'listOwnershipChangesOfVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/give-ownership', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requestVideoOwnershipChangeParams,
    body: ApiModel.requestVideoOwnershipChangeBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'Request ownership change',
      operationId: 'requestVideoOwnershipChange',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-channels/ownership', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listChannelOwnershipChangesQuery,
    response: { 200: ApiModel.listChannelOwnershipChangesResponse200, 401: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'List channel ownership changes',
      description:
        'List ownership change requests received by the authenticated user and requests sent by channels managed by the authenticated user',
      operationId: 'listChannelOwnershipChanges',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/ownership/:id/accept', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.acceptChannelOwnershipChangeParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['Ownership Change'],
      summary: 'Accept channel ownership change request',
      operationId: 'acceptChannelOwnershipChange',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/ownership/:id/refuse', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.refuseChannelOwnershipChangeParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'Refuse channel ownership change request',
      operationId: 'refuseChannelOwnershipChange',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-channels/ownership/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteChannelOwnershipChangeParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'Delete channel ownership change request',
      description:
        'Delete a channel ownership change request. Only channel owners can delete the request.',
      operationId: 'deleteChannelOwnershipChange',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-channels/:channelHandle/ownership', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listOwnershipChangesOfChannelParams,
    query: ApiModel.listOwnershipChangesOfChannelQuery,
    response: {
      200: ApiModel.listOwnershipChangesOfChannelResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Ownership Change'],
      summary: 'List ownership change requests for a channel',
      description:
        'List all ownership change requests for a specific channel. The authenticated user must be able to manage the channel.',
      operationId: 'listOwnershipChangesOfChannel',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/:channelHandle/give-ownership', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requestChannelOwnershipChangeParams,
    body: ApiModel.requestChannelOwnershipChangeBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Ownership Change'],
      summary: 'Request channel ownership change',
      operationId: 'requestChannelOwnershipChange',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/token', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.requestVideoTokenParams,
    headers: ApiModel.requestVideoTokenHeaders,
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
  .post('/api/v1/videos/:videoIdOrUUID/studio/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createVideoStudioTaskParams,
    body: ApiModel.createVideoStudioTaskBody,
    response: {
      200: 'VideoUploadResponse',
      204: t.Void(),
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
    },
    detail: {
      tags: ['Video Transcoding', 'Video'],
      summary: 'Create a studio task',
      description:
        'Create a task to edit a video (cut, add intro/outro etc). By default the video is edited in place. Set `saveAsNewVideo` to keep it untouched and save the result in a new video.',
      operationId: 'createVideoStudioTask',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/duplicate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.duplicateVideoParams,
    body: ApiModel.duplicateVideoBody,
    response: {
      200: 'VideoUploadResponse',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: t.Void(),
      413: t.Void(),
    },
    detail: {
      tags: ['Video'],
      summary: 'Duplicate a video',
      description:
        'Create a copy of a local video, in the same channel.\n\nThe copy of a blocked video (that only moderators can duplicate) is blocked for the same reason.\n',
      operationId: 'duplicateVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getVideosQuery,
    response: { 200: 'VideoListResponse' },
    detail: { tags: ['Video'], summary: 'List videos', operationId: 'getVideos' },
  })
  .get('/api/v1/recommendations/videos', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRecommendationVideosQuery,
    headers: ApiModel.getRecommendationVideosHeaders,
    response: {
      200: 'VideoListResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Video'],
      summary: 'List recommended videos',
      description:
        'Return videos recommended next to a reference video (or general recommendations if no reference video is given).\n\nPeerTube decides the recommendation algorithm: it currently lists videos sharing tags with the reference video\n(excluding videos already watched by the authenticated user), then the latest videos.\nAll returned videos are restricted to the `scope`, which defaults to the `recommendationScope` of the reference video.\n',
      operationId: 'getRecommendationVideos',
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
  .get('/api/v1/videos/licences', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getLicencesResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'List available video licences',
      operationId: 'getLicences',
    },
  })
  .get('/api/v1/videos/languages', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLanguagesQuery,
    response: { 200: ApiModel.getLanguagesResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'List available video languages',
      operationId: 'getLanguages',
    },
  })
  .get('/api/v1/videos/privacies', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getVideoPrivacyPoliciesResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'List available video privacy policies',
      operationId: 'getVideoPrivacyPolicies',
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoParams,
    headers: ApiModel.getVideoHeaders,
    response: { 200: 'VideoDetails', 401: 'ServerError', 403: 'ServerError' },
    detail: { tags: ['Video'], summary: 'Get a video', operationId: 'getVideo' },
  })
  .put('/api/v1/videos/:videoIdOrUUID', ({ params, body }) => { throw new Error('Not implemented') }, {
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
  .delete('/api/v1/videos/:videoIdOrUUID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Delete a video',
      operationId: 'delVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/views', ({ params, body }) => { throw new Error('Not implemented') }, {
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
  .get('/api/v1/videos/:videoIdOrUUID/stats/overall', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoOverallStatsParams,
    query: ApiModel.getVideoOverallStatsQuery,
    response: { 200: 'VideoStatsOverall' },
    detail: {
      tags: ['Video Stats'],
      summary: 'Get overall stats of a video',
      operationId: 'getVideoOverallStats',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/stats/user-agent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoUserAgentStatsParams,
    query: ApiModel.getVideoUserAgentStatsQuery,
    response: { 200: 'VideoStatsUserAgent' },
    detail: {
      tags: ['Video Stats'],
      summary: 'Get user agent stats of a video',
      operationId: 'getVideoUserAgentStats',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/stats/retention', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoRetentionStatsParams,
    response: { 200: 'VideoStatsRetention' },
    detail: {
      tags: ['Video Stats'],
      summary: 'Get retention stats of a video',
      operationId: 'getVideoRetentionStats',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/stats/timeseries/:metric', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoTimeserieStatsParams,
    query: ApiModel.getVideoTimeserieStatsQuery,
    response: { 200: 'VideoStatsTimeserie' },
    detail: {
      tags: ['Video Stats'],
      summary: 'Get timeserie stats of a video',
      operationId: 'getVideoTimeserieStats',
      security: [{ OAuth2: [] }],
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
      400: t.Void(),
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
  .post('/api/v1/videos/imports/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cancelVideoImportParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Imports'],
      summary: 'Cancel video import',
      description: 'Cancel a pending video import',
      operationId: 'cancelVideoImport',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/imports/:id/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retryVideoImportParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Imports'],
      summary: 'Retry video import',
      description:
        '**PeerTube >= 8.0** Retry a failed or cancelled (**PeerTube >= 8.3**) video import.\n',
      operationId: 'retryVideoImport',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/import/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.retryImportOfVideoParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Imports'],
      summary: 'Retry the import of a video',
      description:
        '**PeerTube >= 9.0** Retry the failed or cancelled import of a video, without having to know the video import id.\n',
      operationId: 'retryImportOfVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/imports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVideoImportParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Imports'],
      summary: 'Delete video import',
      description: 'Delete ended video import',
      operationId: 'deleteVideoImport',
      security: [{ OAuth2: [] }],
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
  .get('/api/v1/videos/live/:id/sessions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listLiveSessionsParams,
    query: ApiModel.listLiveSessionsQuery,
    response: { 200: ApiModel.listLiveSessionsResponse200 },
    detail: {
      tags: ['Live Videos'],
      summary: 'List live sessions',
      description: 'List all sessions created in a particular live',
      operationId: 'listLiveSessions',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/live-session', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getReplayLiveSessionParams,
    headers: ApiModel.getReplayLiveSessionHeaders,
    response: { 200: 'LiveVideoSessionResponse' },
    detail: {
      tags: ['Live Videos'],
      summary: 'Get live session of a replay',
      description:
        'If the video is a replay of a live, you can find the associated live session using this endpoint',
      operationId: 'getReplayLiveSession',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/source', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoSourceParams,
    response: { 200: 'VideoSource' },
    detail: {
      tags: ['Video'],
      summary: 'Get video source file metadata',
      description: 'Get metadata and download link of original video file',
      operationId: 'getVideoSource',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/:videoIdOrUUID/source/file', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVideoSourceFileParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video'],
      summary: 'Delete video source file',
      operationId: 'deleteVideoSourceFile',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .put(
    '/api/v1/videos/:videoIdOrUUID/source/replace-resumable',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.replaceVideoSourceResumableParams,
      query: ApiModel.replaceVideoSourceResumableQuery,
      headers: ApiModel.replaceVideoSourceResumableHeaders,
      body: ApiModel.replaceVideoSourceResumableBody,
      response: {
        204: t.Void(),
        308: t.Void(),
        400: t.Void(),
        403: t.Void(),
        404: t.Void(),
        409: t.Void(),
        422: t.Void(),
        429: t.Void(),
        503: t.Void(),
      },
      detail: {
        tags: ['Video', 'Video Upload'],
        summary: 'Send chunk for the resumable replacement of a video',
        description:
          '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to continue, pause or resume the replacement of a video',
        operationId: 'replaceVideoSourceResumable',
        security: [{ OAuth2: [] }],
      },
    },
  )
  .post(
    '/api/v1/videos/:videoIdOrUUID/source/replace-resumable',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.replaceVideoSourceResumableInitParams,
      headers: ApiModel.replaceVideoSourceResumableInitHeaders,
      body: 'VideoReplaceSourceRequestResumable',
      response: { 200: t.Void(), 201: t.Void(), 413: t.Void(), 415: t.Void() },
      detail: {
        tags: ['Video', 'Video Upload'],
        summary: 'Initialize the resumable replacement of a video',
        description:
          '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to initialize the replacement of a video',
        operationId: 'replaceVideoSourceResumableInit',
        security: [{ OAuth2: [] }],
      },
    },
  )
  .delete(
    '/api/v1/videos/:videoIdOrUUID/source/replace-resumable',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.replaceVideoSourceResumableCancelParams,
      query: ApiModel.replaceVideoSourceResumableCancelQuery,
      headers: ApiModel.replaceVideoSourceResumableCancelHeaders,
      response: { 204: t.Void(), 404: t.Void() },
      detail: {
        tags: ['Video', 'Video Upload'],
        summary: 'Cancel the resumable replacement of a video',
        description:
          '**PeerTube >= 6.0** Uses [a resumable protocol](https://github.com/kukhariev/node-uploadx/blob/master/proto.md) to cancel the replacement of a video',
        operationId: 'replaceVideoSourceResumableCancel',
        security: [{ OAuth2: [] }],
      },
    },
  )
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
  .post('/api/v1/abuses', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.reportAbuseHeaders,
    body: ApiModel.reportAbuseBody,
    response: { 200: ApiModel.reportAbuseResponse200, 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Report an abuse',
      description:
        'You cannot report a video that you own or on which you are a collaborator (video channel editor).\n',
      operationId: 'reportAbuse',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/abuses/:abuseId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAbuseParams,
    body: ApiModel.updateAbuseBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Update an abuse',
      operationId: 'updateAbuse',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .delete('/api/v1/abuses/:abuseId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAbuseParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Delete an abuse',
      operationId: 'deleteAbuse',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .get('/api/v1/abuses/:abuseId/messages', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAbuseMessagesParams,
    response: { 200: ApiModel.listAbuseMessagesResponse200 },
    detail: {
      tags: ['Abuses'],
      summary: 'List messages of an abuse',
      operationId: 'listAbuseMessages',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/abuses/:abuseId/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addAbuseMessageParams,
    body: ApiModel.addAbuseMessageBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Add message to an abuse',
      operationId: 'addAbuseMessage',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/abuses/:abuseId/messages/:abuseMessageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAbuseMessageParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Abuses'],
      summary: 'Delete an abuse message',
      operationId: 'deleteAbuseMessage',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/videos/:videoIdOrUUID/blacklist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVideoBlockParams,
    body: 'VideoBlacklistUpdate',
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Blocks'],
      summary: 'Update a video block',
      operationId: 'updateVideoBlock',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/blacklist', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addVideoBlockParams,
    body: 'VideoBlacklistCreate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Blocks'],
      summary: 'Block a video',
      operationId: 'addVideoBlock',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .delete('/api/v1/videos/:videoIdOrUUID/blacklist', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoBlockParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Blocks'],
      summary: 'Unblock a video by its id',
      operationId: 'delVideoBlock',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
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
  .get('/api/v1/videos/:videoIdOrUUID/storyboards', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listVideoStoryboardsParams,
    response: { 200: ApiModel.listVideoStoryboardsResponse200 },
    detail: {
      tags: ['Video'],
      summary: 'List storyboards of a video',
      description: '**PeerTube >= 6.0**',
      operationId: 'listVideoStoryboards',
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/captions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoCaptionsParams,
    headers: ApiModel.getVideoCaptionsHeaders,
    response: { 200: ApiModel.getVideoCaptionsResponse200 },
    detail: {
      tags: ['Video Captions'],
      summary: 'List captions of a video',
      operationId: 'getVideoCaptions',
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/captions/generate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.generateVideoCaptionParams,
    body: ApiModel.generateVideoCaptionBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Captions'],
      summary: 'Generate a video caption',
      description: '**PeerTube >= 6.2** This feature has to be enabled by the administrator',
      operationId: 'generateVideoCaption',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .put('/api/v1/videos/:videoIdOrUUID/captions/:captionLanguage', ({ params, body }) => { throw new Error('Not implemented') }, {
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
  .delete('/api/v1/videos/:videoIdOrUUID/captions/:captionLanguage', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoCaptionParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Captions'],
      summary: 'Delete a video caption',
      operationId: 'delVideoCaption',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/chapters', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoChaptersParams,
    headers: ApiModel.getVideoChaptersHeaders,
    response: { 200: 'VideoChapters' },
    detail: {
      tags: ['Video Chapters'],
      summary: 'Get chapters of a video',
      description: '**PeerTube >= 6.0**',
      operationId: 'getVideoChapters',
    },
  })
  .put('/api/v1/videos/:videoIdOrUUID/chapters', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replaceVideoChaptersParams,
    body: ApiModel.replaceVideoChaptersBody,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Chapters'],
      summary: 'Replace video chapters',
      description: '**PeerTube >= 6.0**',
      operationId: 'replaceVideoChapters',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/embed-privacy', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoEmbedPrivacyParams,
    response: { 200: ApiModel.getVideoEmbedPrivacyResponse200, 400: t.Void() },
    detail: {
      tags: ['Video Embed Privacy'],
      summary: 'Get video embed privacy',
      description: '**PeerTube >= 8.1**',
      operationId: 'getVideoEmbedPrivacy',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .put('/api/v1/videos/:videoIdOrUUID/embed-privacy', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVideoEmbedPrivacyParams,
    body: ApiModel.updateVideoEmbedPrivacyBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Video Embed Privacy'],
      summary: 'Update video embed privacy',
      description: '**PeerTube >= 8.1**',
      operationId: 'updateVideoEmbedPrivacy',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/embed-privacy/allowed', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.isVideoEmbedOnDomainAllowedParams,
    query: ApiModel.isVideoEmbedOnDomainAllowedQuery,
    response: { 200: ApiModel.isVideoEmbedOnDomainAllowedResponse200, 400: t.Void() },
    detail: {
      tags: ['Video Embed Privacy'],
      summary: 'Check if embed is allowed',
      description:
        '**PeerTube >= 8.1** Check if video embed is allowed on a specific domain according to the video embed privacy settings',
      operationId: 'isVideoEmbedOnDomainAllowed',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/passwords', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listVideoPasswordsParams,
    query: ApiModel.listVideoPasswordsQuery,
    response: { 200: 'VideoPasswordList', 400: t.Void() },
    detail: {
      tags: ['Video Passwords'],
      summary: 'List video passwords',
      description: '**PeerTube >= 6.0**',
      operationId: 'listVideoPasswords',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .put('/api/v1/videos/:videoIdOrUUID/passwords', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVideoPasswordListParams,
    body: ApiModel.updateVideoPasswordListBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Video Passwords'],
      summary: 'Update video passwords',
      description: '**PeerTube >= 6.0**',
      operationId: 'updateVideoPasswordList',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/passwords', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addVideoPasswordParams,
    body: ApiModel.addVideoPasswordBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Video Passwords'],
      summary: 'Add a video password',
      description: '**PeerTube >= 8.0**',
      operationId: 'addVideoPassword',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .delete('/api/v1/videos/:videoIdOrUUID/passwords/:passwordId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeVideoPasswordParams,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Video Passwords'],
      summary: 'Delete a video password',
      description: '**PeerTube >= 6.0**',
      operationId: 'removeVideoPassword',
      security: [{ OAuth2: ['user'] }],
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
  .get('/api/v1/video-channels/:channelHandle/activities', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listVideoChannelActivitiesParams,
    query: ApiModel.listVideoChannelActivitiesQuery,
    response: { 200: 'ChannelActivityListResponse' },
    detail: {
      tags: ['Video Channels'],
      summary: 'List activities of a video channel',
      description: '**PeerTube >= 8.0**',
      operationId: 'listVideoChannelActivities',
    },
  })
  .get('/api/v1/video-channels/:channelHandle/video-playlists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoChannelPlaylistsParams,
    query: ApiModel.getVideoChannelPlaylistsQuery,
    response: { 200: ApiModel.getVideoChannelPlaylistsResponse200 },
    detail: {
      tags: ['Video Playlists', 'Video Channels'],
      summary: 'List playlists of a channel',
      operationId: 'getVideoChannelPlaylists',
    },
  })
  .post('/api/v1/video-channels/:channelHandle/video-playlists/reorder', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reorderVideoPlaylistsOfChannelParams,
    body: ApiModel.reorderVideoPlaylistsOfChannelBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Playlists', 'Video Channels'],
      summary: 'Reorder channel playlists',
      operationId: 'reorderVideoPlaylistsOfChannel',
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
  .post('/api/v1/video-channels/:channelHandle/avatar/pick', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVideoChannelAvatarParams,
    body: ApiModel.updateVideoChannelAvatarBody,
    response: { 200: ApiModel.updateVideoChannelAvatarResponse200, 413: t.Void() },
    detail: {
      tags: ['Video Channels'],
      summary: 'Update channel avatar',
      operationId: 'updateVideoChannelAvatar',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-channels/:channelHandle/avatar', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVideoChannelAvatarParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Channels'],
      summary: 'Delete channel avatar',
      operationId: 'deleteVideoChannelAvatar',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/:channelHandle/banner/pick', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVideoChannelBannerParams,
    body: ApiModel.updateVideoChannelBannerBody,
    response: { 200: ApiModel.updateVideoChannelBannerResponse200, 413: t.Void() },
    detail: {
      tags: ['Video Channels'],
      summary: 'Update channel banner',
      operationId: 'updateVideoChannelBanner',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-channels/:channelHandle/banner', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVideoChannelBannerParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Channels'],
      summary: 'Delete channel banner',
      operationId: 'deleteVideoChannelBanner',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/:channelHandle/import-videos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.importVideosInChannelParams,
    body: 'ImportVideosInChannelCreate',
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Channels', 'Channels Sync'],
      summary: 'Import videos in channel',
      description: 'Import a remote channel/playlist videos into a channel',
      operationId: 'importVideosInChannel',
      security: [{ OAuth2: [] }],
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
  .get('/api/v1/player-settings/videos/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoPlayerSettingsParams,
    query: ApiModel.getVideoPlayerSettingsQuery,
    response: { 200: 'PlayerVideoSettings', 404: t.Void() },
    detail: {
      tags: ['Player Settings'],
      summary: 'Get video player settings',
      description:
        'Get player settings for a specific video. Returns video-specific settings merged with channel player settings.',
      operationId: 'getVideoPlayerSettings',
    },
  })
  .put('/api/v1/player-settings/videos/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVideoPlayerSettingsParams,
    body: 'PlayerVideoSettingsUpdate',
    response: { 200: 'PlayerVideoSettings', 404: t.Void() },
    detail: {
      tags: ['Player Settings'],
      summary: 'Update video player settings',
      description: 'Update player settings for a specific video',
      operationId: 'updateVideoPlayerSettings',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/player-settings/video-channels/:channelHandle', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getChannelPlayerSettingsParams,
    query: ApiModel.getChannelPlayerSettingsQuery,
    response: { 200: 'PlayerChannelSettings', 404: t.Void() },
    detail: {
      tags: ['Player Settings'],
      summary: 'Get channel player settings',
      description: 'Get player settings for a video channel.',
      operationId: 'getChannelPlayerSettings',
    },
  })
  .put('/api/v1/player-settings/video-channels/:channelHandle', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateChannelPlayerSettingsParams,
    body: 'PlayerChannelSettingsUpdate',
    response: { 200: 'PlayerChannelSettings', 404: t.Void() },
    detail: {
      tags: ['Player Settings'],
      summary: 'Update channel player settings',
      description: 'Update default player settings for a video channel.',
      operationId: 'updateChannelPlayerSettings',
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
  .get('/api/v1/video-playlists/:playlistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoPlaylistParams,
    response: { 200: 'VideoPlaylist' },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Get a video playlist',
      operationId: 'getVideoPlaylist',
    },
  })
  .put('/api/v1/video-playlists/:playlistId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateVideoPlaylistParams,
    body: ApiModel.updateVideoPlaylistBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Update a video playlist',
      description:
        'If the video playlist is set as public, the playlist must have a assigned channel.',
      operationId: 'updateVideoPlaylist',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/video-playlists/:playlistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVideoPlaylistParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Delete a video playlist',
      operationId: 'deleteVideoPlaylist',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/video-playlists/:playlistId/videos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getVideoPlaylistVideosParams,
    query: ApiModel.getVideoPlaylistVideosQuery,
    response: { 200: ApiModel.getVideoPlaylistVideosResponse200 },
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
      summary: 'Reorder playlist elements',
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
  .get('/api/v1/users/me/video-playlists/videos-exist', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMyPlaylistsVideosExistQuery,
    response: { 200: ApiModel.getMyPlaylistsVideosExistResponse200 },
    detail: {
      tags: ['Video Playlists'],
      summary: 'Check video exists in my playlists',
      operationId: 'getMyPlaylistsVideosExist',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/accounts/:name/video-playlists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountPlaylistsParams,
    query: ApiModel.getAccountPlaylistsQuery,
    response: { 200: ApiModel.getAccountPlaylistsResponse200 },
    detail: {
      tags: ['Video Playlists', 'Accounts'],
      summary: 'List playlists of an account',
      operationId: 'getAccountPlaylists',
    },
  })
  .get('/api/v1/accounts/:name/video-channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountVideoChannelsParams,
    query: ApiModel.getAccountVideoChannelsQuery,
    response: { 200: 'VideoChannelList' },
    detail: {
      tags: ['Video Channels', 'Accounts'],
      summary: 'List video channels of an account',
      operationId: 'getAccountVideoChannels',
    },
  })
  .get('/api/v1/accounts/:name/video-channel-syncs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountVideoChannelSyncsParams,
    query: ApiModel.getAccountVideoChannelSyncsQuery,
    response: { 200: 'VideoChannelSyncList' },
    detail: {
      tags: ['Video Channels', 'Channels Sync', 'Accounts'],
      summary: 'List the synchronizations of video channels of an account',
      operationId: 'getAccountVideoChannelSyncs',
    },
  })
  .get('/api/v1/accounts/:name/ratings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountRatingsParams,
    query: ApiModel.getAccountRatingsQuery,
    response: { 200: ApiModel.getAccountRatingsResponse200 },
    detail: {
      tags: ['Accounts'],
      summary: 'List ratings of an account',
      operationId: 'getAccountRatings',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/videos/:videoIdOrUUID/comment-threads', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listVideoCommentThreadsParams,
    query: ApiModel.listVideoCommentThreadsQuery,
    headers: ApiModel.listVideoCommentThreadsHeaders,
    response: { 200: 'CommentThreadResponse' },
    detail: {
      tags: ['Video Comments'],
      summary: 'List threads of a video',
      operationId: 'listVideoCommentThreads',
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/comment-threads', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addVideoCommentThreadParams,
    body: ApiModel.addVideoCommentThreadBody,
    response: { 200: 'CommentThreadPostResponse', 404: t.Void() },
    detail: {
      tags: ['Video Comments'],
      summary: 'Create a thread',
      operationId: 'addVideoCommentThread',
      security: [{ OAuth2: [] }],
    },
  })
  .get(
    '/api/v1/videos/:videoIdOrUUID/comment-threads/:threadId',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getVideoCommentThreadParams,
      query: ApiModel.getVideoCommentThreadQuery,
      headers: ApiModel.getVideoCommentThreadHeaders,
      response: { 200: 'VideoCommentThreadTree' },
      detail: {
        tags: ['Video Comments'],
        summary: 'Get a thread',
        description:
          'Since PeerTube 8.3 the returned tree is truncated: only the first replies of each comment are included, and only down to `maxDepth` nesting levels. Use `GET /api/v1/videos/{id}/comments/{commentId}/replies` to fetch the replies that are missing, comparing `children` and `totalChildren` of each node of the tree.\n',
        operationId: 'getVideoCommentThread',
      },
    },
  )
  .get(
    '/api/v1/videos/:videoIdOrUUID/comments/:commentId/replies',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.listVideoCommentRepliesParams,
      query: ApiModel.listVideoCommentRepliesQuery,
      headers: ApiModel.listVideoCommentRepliesHeaders,
      response: { 200: ApiModel.listVideoCommentRepliesResponse200 },
      detail: {
        tags: ['Video Comments'],
        summary: 'List replies of a comment',
        description:
          '**PeerTube >= 8.3** List the direct replies of a comment, each of them nested up to `maxDepth` levels. Used to unfold the parts of a thread that `GET /api/v1/videos/{id}/comment-threads/{threadId}` truncated.\n',
        operationId: 'listVideoCommentReplies',
      },
    },
  )
  .get('/api/v1/videos/comments', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listInstanceCommentsQuery,
    response: { 200: ApiModel.listInstanceCommentsResponse200 },
    detail: {
      tags: ['Video Comments'],
      summary: 'List instance comments',
      operationId: 'listInstanceComments',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/comments/:commentId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.replyVideoCommentParams,
    headers: ApiModel.replyVideoCommentHeaders,
    body: ApiModel.replyVideoCommentBody,
    response: { 200: 'CommentThreadPostResponse', 404: t.Void() },
    detail: {
      tags: ['Video Comments'],
      summary: 'Reply to a thread of a video',
      operationId: 'replyVideoComment',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/:videoIdOrUUID/comments/:commentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteVideoCommentParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Video Comments'],
      summary: 'Delete a comment or a reply',
      operationId: 'deleteVideoComment',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/comments/:commentId/approve', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.approveVideoCommentParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Video Comments'],
      summary: 'Approve a comment',
      description: '**PeerTube >= 6.2** Approve a comment that requires a review',
      operationId: 'approveVideoComment',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/videos/:videoIdOrUUID/rate', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.rateVideoParams,
    headers: ApiModel.rateVideoHeaders,
    body: ApiModel.rateVideoBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Rates'],
      summary: 'Like/dislike a video',
      operationId: 'rateVideo',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/videos/:videoIdOrUUID/hls', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoHLSParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Files'],
      summary: 'Delete video HLS files',
      operationId: 'delVideoHLS',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/videos/:videoIdOrUUID/web-videos', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.delVideoWebVideosParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Video Files'],
      summary: 'Delete video Web Video files',
      description: '**PeerTube >= 6.0**',
      operationId: 'delVideoWebVideos',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/videos/:videoIdOrUUID/transcoding', ({ params, body }) => { throw new Error('Not implemented') }, {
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
  .get('/api/v1/search/videos', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchVideosQuery,
    response: { 200: 'VideoListResponse', 500: t.Void() },
    detail: { tags: ['Search', 'Video'], summary: 'Search videos', operationId: 'searchVideos' },
  })
  .get('/api/v1/search/video-channels', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchChannelsQuery,
    response: { 200: 'VideoChannelList', 500: t.Void() },
    detail: {
      tags: ['Search', 'Video Channels'],
      summary: 'Search channels',
      operationId: 'searchChannels',
    },
  })
  .get('/api/v1/search/video-playlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchPlaylistsQuery,
    response: { 200: ApiModel.searchPlaylistsResponse200, 500: t.Void() },
    detail: {
      tags: ['Search', 'Video Playlists'],
      summary: 'Search playlists',
      operationId: 'searchPlaylists',
    },
  })
  .get('/api/v1/blocklist/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getBlocklistStatusQuery,
    response: { 200: 'BlockStatus' },
    detail: {
      tags: ['Account Blocklist', 'Server Blocklist'],
      summary: 'Get block status of accounts/hosts',
      operationId: 'getBlocklistStatus',
    },
  })
  .get('/api/v1/users/me/blocklist/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMyBlockedAccountsQuery,
    response: { 200: ApiModel.getMyBlockedAccountsResponse200, 401: t.Void() },
    detail: {
      tags: ['Account Blocklist'],
      summary: 'List accounts blocked by my account',
      description: 'Get the list of accounts that the authenticated user has blocked',
      operationId: 'getMyBlockedAccounts',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .post('/api/v1/users/me/blocklist/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.blockAccountBody,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account Blocklist'],
      summary: 'Block an account by my account',
      description: "Add an account to the authenticated user's blocklist",
      operationId: 'blockAccount',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .delete('/api/v1/users/me/blocklist/accounts/:accountName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unblockAccountParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account Blocklist'],
      summary: 'Unblock an account by my account',
      description: "Remove an account from the authenticated user's blocklist",
      operationId: 'unblockAccount',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/users/me/blocklist/servers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getMyBlockedServersQuery,
    response: { 200: ApiModel.getMyBlockedServersResponse200, 401: t.Void() },
    detail: {
      tags: ['Account Blocklist'],
      summary: 'List servers blocked by my account',
      description: 'Get the list of servers that the authenticated user has blocked',
      operationId: 'getMyBlockedServers',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .post('/api/v1/users/me/blocklist/servers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.blockServerBody,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account Blocklist'],
      summary: 'Block a server by my account',
      description: "Add a server to the authenticated user's blocklist",
      operationId: 'blockServer',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .delete('/api/v1/users/me/blocklist/servers/:host', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unblockServerParams,
    response: { 204: t.Void(), 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Account Blocklist'],
      summary: 'Unblock a server by my account',
      description: "Remove a server from the authenticated user's blocklist",
      operationId: 'unblockServer',
      security: [{ OAuth2: ['user'] }],
    },
  })
  .get('/api/v1/server/blocklist/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getServerBlockedAccountsQuery,
    response: { 200: ApiModel.getServerBlockedAccountsResponse200 },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'List blocked accounts by server',
      operationId: 'getServerBlockedAccounts',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/blocklist/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.blockAccountByServerBody,
    response: { 200: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'Block an account by server',
      operationId: 'blockAccountByServer',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/server/blocklist/accounts/:accountName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unblockAccountByServerParams,
    response: { 201: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'Unblock an account by server',
      operationId: 'unblockAccountByServer',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/blocklist/servers', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getServerBlockedServersQuery,
    response: { 200: ApiModel.getServerBlockedServersResponse200 },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'List blocked servers by server',
      operationId: 'getServerBlockedServers',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/blocklist/servers', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.blockServerByServerBody,
    response: { 204: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'Block a server by server',
      operationId: 'blockServerByServer',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/server/blocklist/servers/:host', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unblockServerByServerParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'Unblock a server by server',
      operationId: 'unblockServerByServer',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/blocklist/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listServerBlocklistSubscriptionsQuery,
    response: { 200: ApiModel.listServerBlocklistSubscriptionsResponse200 },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'List server blocklist subscriptions',
      operationId: 'listServerBlocklistSubscriptions',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/blocklist/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.addServerBlocklistSubscriptionBody,
    response: { 200: 'BlocklistSubscription', 409: t.Void() },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'Add a server blocklist subscription',
      operationId: 'addServerBlocklistSubscription',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/server/blocklist/subscriptions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteServerBlocklistSubscriptionParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'Delete a server blocklist subscription',
      operationId: 'deleteServerBlocklistSubscription',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/server/blocklist/public-log', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listServerBlocklistPublicLogQuery,
    response: { 200: 'AutoMuteList', 403: t.Void() },
    detail: {
      tags: ['Server Blocklist'],
      summary: 'List publicly shared server blocklist log entries',
      operationId: 'listServerBlocklistPublicLog',
    },
  })
  .put('/api/v1/server/redundancy/:host', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateServerRedundancyParams,
    body: ApiModel.updateServerRedundancyBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Instance Redundancy'],
      summary: 'Update a server redundancy policy',
      operationId: 'updateServerRedundancy',
      security: [{ OAuth2: ['admin'] }],
    },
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
  .get('/api/v1/server/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerStats' },
    detail: {
      tags: ['Stats'],
      summary: 'Get instance stats',
      description: 'Get instance public statistics. This endpoint is cached.',
      operationId: 'getInstanceStats',
    },
  })
  .post('/api/v1/server/contact', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.contactAdministratorBody,
    response: { 204: t.Void(), 403: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Contact'],
      summary: 'Contact the instance administrators',
      operationId: 'contactAdministrator',
    },
  })
  .get('/api/v1/server/debug', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getDebugResponse200 },
    detail: {
      tags: ['Debug'],
      summary: 'Get debug information',
      description: 'Retrieve internal debug information for administrators.',
      operationId: 'getDebug',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/debug/run-command', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.runDebugCommandBody,
    response: { 204: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Debug'],
      summary: 'Run a debug command',
      description: 'Run an internal debug command as an administrator.',
      operationId: 'runDebugCommand',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/server/logs/client', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendClientLog',
    response: { 204: t.Void() },
    detail: { tags: ['Logs'], summary: 'Send client log', operationId: 'sendClientLog' },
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
  .get('/api/v1/server/audit-logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getInstanceAuditLogsQuery,
    response: { 200: ApiModel.getInstanceAuditLogsResponse200, 403: t.Void() },
    detail: {
      tags: ['Logs'],
      summary: 'Get instance audit logs',
      description:
        'User, administration and moderation actions recorded by all the PeerTube processes of the instance.\n\nBy default (`format=array`), returns an array of at most the 10,000 most recent entries of the requested date range, oldest first.\n`startDate` is then required and pagination parameters are ignored.\n\nWith `format=list`, returns a paginated list.\n',
      operationId: 'getInstanceAuditLogs',
      security: [{ OAuth2: ['admin'] }],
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
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'Install a plugin',
      operationId: 'addPlugin',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/plugins/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updatePluginBody,
    response: { 204: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void(), 429: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: 'Update a plugin',
      operationId: 'updatePlugin',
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
  .put('/api/v1/plugins/:npmName/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePluginSettingsParams,
    body: ApiModel.updatePluginSettingsBody,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: "Set a plugin's settings",
      operationId: 'updatePluginSettings',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/plugins/:npmName/public-settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPluginPublicSettingsParams,
    response: { 200: ApiModel.getPluginPublicSettingsResponse200, 404: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: "Get a plugin's public settings",
      operationId: 'getPluginPublicSettings',
    },
  })
  .get('/api/v1/plugins/:npmName/registered-settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPluginRegisteredSettingsParams,
    response: { 200: ApiModel.getPluginRegisteredSettingsResponse200, 404: t.Void() },
    detail: {
      tags: ['Plugins'],
      summary: "Get a plugin's registered settings",
      operationId: 'getPluginRegisteredSettings',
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
      operationId: 'createPlaybackMetrics',
    },
  })
  .post('/api/v1/runners/registration-tokens/generate', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: {
      tags: ['Runner Registration Token'],
      summary: 'Generate registration token',
      description: 'Generate a new runner registration token',
      operationId: 'generateRunnerRegistrationToken',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/runners/registration-tokens/:registrationTokenId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRunnerRegistrationTokenParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runner Registration Token'],
      summary: 'Remove registration token',
      description:
        'Remove a registration token. Runners that used this token for their registration are automatically removed.',
      operationId: 'deleteRunnerRegistrationToken',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/runners/registration-tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listRunnerRegistrationTokensQuery,
    response: { 200: ApiModel.listRunnerRegistrationTokensResponse200 },
    detail: {
      tags: ['Runner Registration Token'],
      summary: 'List registration tokens',
      operationId: 'listRunnerRegistrationTokens',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/runners/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.registerRunnerBody,
    response: { 200: ApiModel.registerRunnerResponse200 },
    detail: {
      tags: ['Runners'],
      summary: 'Register a new runner',
      description: 'API used by PeerTube runners',
      operationId: 'registerRunner',
    },
  })
  .post('/api/v1/runners/unregister', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.unregisterRunnerBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runners'],
      summary: 'Unregister a runner',
      description: 'API used by PeerTube runners',
      operationId: 'unregisterRunner',
    },
  })
  .delete('/api/v1/runners/:runnerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRunnerParams,
    body: ApiModel.deleteRunnerBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runners'],
      summary: 'Delete a runner',
      operationId: 'deleteRunner',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/runners', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listRunnersQuery,
    response: { 200: ApiModel.listRunnersResponse200 },
    detail: {
      tags: ['Runners'],
      summary: 'List runners',
      operationId: 'listRunners',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .post('/api/v1/runners/jobs/request', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.requestRunnerJobBody,
    response: { 200: ApiModel.requestRunnerJobResponse200 },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'Request a new job',
      description: 'API used by PeerTube runners',
      operationId: 'requestRunnerJob',
    },
  })
  .post('/api/v1/runners/jobs/:jobUUID/accept', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.acceptRunnerJobParams,
    body: ApiModel.acceptRunnerJobBody,
    response: { 200: ApiModel.acceptRunnerJobResponse200 },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'Accept job',
      description: 'API used by PeerTube runners',
      operationId: 'acceptRunnerJob',
    },
  })
  .post('/api/v1/runners/jobs/:jobUUID/abort', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.abortRunnerJobParams,
    body: ApiModel.abortRunnerJobBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'Abort job',
      description: 'API used by PeerTube runners',
      operationId: 'abortRunnerJob',
    },
  })
  .post('/api/v1/runners/jobs/:jobUUID/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateRunnerJobParams,
    body: ApiModel.updateRunnerJobBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'Update job',
      description: 'API used by PeerTube runners',
      operationId: 'updateRunnerJob',
    },
  })
  .post('/api/v1/runners/jobs/:jobUUID/error', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.errorRunnerJobParams,
    body: ApiModel.errorRunnerJobBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'Post job error',
      description: 'API used by PeerTube runners',
      operationId: 'errorRunnerJob',
    },
  })
  .post('/api/v1/runners/jobs/:jobUUID/success', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.successRunnerJobParams,
    body: ApiModel.successRunnerJobBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'Post job success',
      description: 'API used by PeerTube runners',
      operationId: 'successRunnerJob',
    },
  })
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/max-quality/audio',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.downloadRunnerJobMaxQualityAudioParams,
      body: ApiModel.downloadRunnerJobMaxQualityAudioBody,
      response: { 200: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Runner Jobs'],
        summary: 'Download the max-quality audio file for a job video',
        description: 'API used by PeerTube runners.',
        operationId: 'downloadRunnerJobMaxQualityAudio',
      },
    },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/max-quality',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.downloadRunnerJobMaxQualityVideoParams,
      body: ApiModel.downloadRunnerJobMaxQualityVideoBody,
      response: { 200: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Runner Jobs'],
        summary: 'Download the max-quality video file for a job video',
        description: 'API used by PeerTube runners.',
        operationId: 'downloadRunnerJobMaxQualityVideo',
      },
    },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/thumbnails/max-quality',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.downloadRunnerJobMaxQualityThumbnailParams,
      body: ApiModel.downloadRunnerJobMaxQualityThumbnailBody,
      response: { 200: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Runner Jobs'],
        summary: 'Download the max-quality thumbnail for a job video',
        description: 'API used by PeerTube runners.',
        operationId: 'downloadRunnerJobMaxQualityThumbnail',
      },
    },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/previews/max-quality',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.downloadRunnerJobMaxQualityPreviewParams,
      body: ApiModel.downloadRunnerJobMaxQualityPreviewBody,
      response: { 200: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Runner Jobs'],
        summary: 'Download the max-quality preview for a job video',
        description: 'API used by PeerTube runners.',
        operationId: 'downloadRunnerJobMaxQualityPreview',
      },
    },
  )
  .post(
    '/api/v1/runners/jobs/:jobUUID/files/videos/:videoIdOrUUID/studio/task-files/:filename',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.downloadRunnerJobStudioTaskFileParams,
      body: ApiModel.downloadRunnerJobStudioTaskFileBody,
      response: { 200: t.Void(), 400: t.Void(), 403: t.Void() },
      detail: {
        tags: ['Runner Jobs'],
        summary: 'Download a video studio task file for a job video',
        description: 'API used by PeerTube runners.',
        operationId: 'downloadRunnerJobStudioTaskFile',
      },
    },
  )
  .post('/api/v1/runners/jobs/:jobUUID/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cancelRunnerJobParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'Cancel a job',
      operationId: 'cancelRunnerJob',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .delete('/api/v1/runners/jobs/:jobUUID', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteRunnerJobParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'Delete a job',
      description:
        'The endpoint will first cancel the job if needed, and then remove it from the database. Children jobs will also be removed',
      operationId: 'deleteRunnerJob',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/runners/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listRunnerJobsQuery,
    response: { 200: ApiModel.listRunnerJobsResponse200 },
    detail: {
      tags: ['Runner Jobs'],
      summary: 'List jobs',
      operationId: 'listRunnerJobs',
      security: [{ OAuth2: ['admin'] }],
    },
  })
  .get('/api/v1/automatic-tags/policies/accounts/:accountName/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountCommentAutoTagPoliciesParams,
    response: { 200: 'CommentAutoTagPolicies' },
    detail: {
      tags: ['Automatic Tags'],
      summary: 'Get account auto tag policies on comments',
      description: '**PeerTube >= 6.2**',
      operationId: 'getAccountCommentAutoTagPolicies',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/automatic-tags/policies/accounts/:accountName/comments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAccountCommentAutoTagPoliciesParams,
    body: ApiModel.updateAccountCommentAutoTagPoliciesBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Automatic Tags'],
      summary: 'Update account auto tag policies on comments',
      description: '**PeerTube >= 6.2**',
      operationId: 'updateAccountCommentAutoTagPolicies',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/automatic-tags/accounts/:accountName/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAccountAvailableAutoTagsParams,
    response: { 200: 'AutomaticTagAvailable' },
    detail: {
      tags: ['Automatic Tags'],
      summary: 'Get account available auto tags',
      description: '**PeerTube >= 6.2**',
      operationId: 'getAccountAvailableAutoTags',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/automatic-tags/server/available', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AutomaticTagAvailable' },
    detail: {
      tags: ['Automatic Tags'],
      summary: 'Get server available auto tags',
      description: '**PeerTube >= 6.2**',
      operationId: 'getServerAvailableAutoTags',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .get('/api/v1/automatic-tags/policies/server/videos', () => { throw new Error('Not implemented') }, {
    response: { 200: 'VideoAutoTagPolicies' },
    detail: {
      tags: ['Automatic Tags'],
      summary: 'Get server auto tag policies for videos',
      description: '**PeerTube >= 8.3**',
      operationId: 'getServerVideoAutoTagPolicies',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .put('/api/v1/automatic-tags/policies/server/videos', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateServerVideoAutoTagPoliciesBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Automatic Tags'],
      summary: 'Update server auto tag policies for videos',
      description: '**PeerTube >= 8.3**',
      operationId: 'updateServerVideoAutoTagPolicies',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .get('/api/v1/watched-words/accounts/:accountName/lists', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAccountWatchedWordsParams,
    response: { 200: ApiModel.listAccountWatchedWordsResponse200 },
    detail: {
      tags: ['Watched Words'],
      summary: 'List account watched words',
      description: '**PeerTube >= 6.2**',
      operationId: 'listAccountWatchedWords',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/watched-words/accounts/:accountName/lists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addAccountWatchedWordsParams,
    body: ApiModel.addAccountWatchedWordsBody,
    response: { 200: ApiModel.addAccountWatchedWordsResponse200 },
    detail: {
      tags: ['Watched Words'],
      summary: 'Add account watched words',
      description: '**PeerTube >= 6.2**',
      operationId: 'addAccountWatchedWords',
      security: [{ OAuth2: [] }],
    },
  })
  .put('/api/v1/watched-words/accounts/:accountName/lists/:listId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAccountWatchedWordsParams,
    body: ApiModel.updateAccountWatchedWordsBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watched Words'],
      summary: 'Update account watched words',
      description: '**PeerTube >= 6.2**',
      operationId: 'updateAccountWatchedWords',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/watched-words/accounts/:accountName/lists/:listId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAccountWatchedWordsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watched Words'],
      summary: 'Delete account watched words',
      description: '**PeerTube >= 6.2**',
      operationId: 'deleteAccountWatchedWords',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/watched-words/server/lists', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.listServerWatchedWordsResponse200 },
    detail: {
      tags: ['Watched Words'],
      summary: 'List server watched words',
      description: '**PeerTube >= 6.2**',
      operationId: 'listServerWatchedWords',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/watched-words/server/lists', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.addServerWatchedWordsBody,
    response: { 200: ApiModel.addServerWatchedWordsResponse200 },
    detail: {
      tags: ['Watched Words'],
      summary: 'Add server watched words',
      description: '**PeerTube >= 6.2**',
      operationId: 'addServerWatchedWords',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .put('/api/v1/watched-words/server/lists/:listId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateServerWatchedWordsParams,
    body: ApiModel.updateServerWatchedWordsBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watched Words'],
      summary: 'Update server watched words',
      description: '**PeerTube >= 6.2**',
      operationId: 'updateServerWatchedWords',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .delete('/api/v1/watched-words/server/lists/:listId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteServerWatchedWordsParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Watched Words'],
      summary: 'Delete server watched words',
      description: '**PeerTube >= 6.2**',
      operationId: 'deleteServerWatchedWords',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .get('/api/v1/watched-words/accounts/:accountName/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listAccountWatchedWordsSubscriptionsParams,
    query: ApiModel.listAccountWatchedWordsSubscriptionsQuery,
    response: { 200: ApiModel.listAccountWatchedWordsSubscriptionsResponse200 },
    detail: {
      tags: ['Watched Words'],
      summary: 'List account watched words subscriptions',
      operationId: 'listAccountWatchedWordsSubscriptions',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/watched-words/accounts/:accountName/subscriptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addAccountWatchedWordsSubscriptionParams,
    body: ApiModel.addAccountWatchedWordsSubscriptionBody,
    response: { 200: 'WatchedWordsSubscription', 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Watched Words'],
      summary: 'Add account watched words subscription',
      operationId: 'addAccountWatchedWordsSubscription',
      security: [{ OAuth2: [] }],
    },
  })
  .delete('/api/v1/watched-words/accounts/:accountName/subscriptions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAccountWatchedWordsSubscriptionParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Watched Words'],
      summary: 'Delete account watched words subscription',
      operationId: 'deleteAccountWatchedWordsSubscription',
      security: [{ OAuth2: [] }],
    },
  })
  .get('/api/v1/watched-words/server/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.listServerWatchedWordsSubscriptionsQuery,
    response: { 200: ApiModel.listServerWatchedWordsSubscriptionsResponse200 },
    detail: {
      tags: ['Watched Words'],
      summary: 'List server watched words subscriptions',
      operationId: 'listServerWatchedWordsSubscriptions',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/watched-words/server/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.addServerWatchedWordsSubscriptionBody,
    response: { 200: 'WatchedWordsSubscription', 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['Watched Words'],
      summary: 'Add server watched words subscription',
      operationId: 'addServerWatchedWordsSubscription',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .delete('/api/v1/watched-words/server/subscriptions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteServerWatchedWordsSubscriptionParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Watched Words'],
      summary: 'Delete server watched words subscription',
      operationId: 'deleteServerWatchedWordsSubscription',
      security: [{ OAuth2: ['admin', 'moderator'] }],
    },
  })
  .post('/api/v1/client-config/update-language', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateClientLanguageBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Client Config'],
      summary: 'Update client language',
      description:
        'Set a cookie so that the next time the client refreshes the HTML of the web interface, PeerTube uses the selected language.',
      operationId: 'updateClientLanguage',
    },
  })
  .post('/api/v1/client-config/update-interface-language', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.updateClientInterfaceLanguageBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['Client Config'],
      summary: 'Update client language',
      description:
        'Set a cookie so that the next time the client refreshes the HTML of the web interface, PeerTube uses the selected language.',
      operationId: 'updateClientInterfaceLanguage',
    },
  })
  .get('/api/v1/video-channels/:channelHandle/collaborators', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listVideoChannelCollaboratorsParams,
    response: { 200: ApiModel.listVideoChannelCollaboratorsResponse200 },
    detail: {
      tags: ['Video Channels'],
      summary: 'List channel collaborators',
      description: '**PeerTube >= 8.0**',
      operationId: 'listVideoChannelCollaborators',
      security: [{ OAuth2: [] }],
    },
  })
  .post('/api/v1/video-channels/:channelHandle/collaborators/invite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.inviteVideoChannelCollaboratorParams,
    body: ApiModel.inviteVideoChannelCollaboratorBody,
    response: { 200: ApiModel.inviteVideoChannelCollaboratorResponse200 },
    detail: {
      tags: ['Video Channels'],
      summary: 'Invite a collaborator',
      description:
        '**PeerTube >= 8.0**  Invite a local user to collaborate on the specified video channel.',
      operationId: 'inviteVideoChannelCollaborator',
      security: [{ OAuth2: [] }],
    },
  })
  .post(
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId/accept',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.acceptVideoChannelCollaboratorParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Video Channels'],
        summary: 'Accept a collaboration invitation',
        description: '**PeerTube >= 8.0**',
        operationId: 'acceptVideoChannelCollaborator',
        security: [{ OAuth2: [] }],
      },
    },
  )
  .post(
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId/reject',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.rejectVideoChannelCollaboratorParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Video Channels'],
        summary: 'Reject a collaboration invitation',
        description: '**PeerTube >= 8.0**',
        operationId: 'rejectVideoChannelCollaborator',
        security: [{ OAuth2: [] }],
      },
    },
  )
  .delete(
    '/api/v1/video-channels/:channelHandle/collaborators/:collaboratorId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.removeVideoChannelCollaboratorParams,
      response: { 204: t.Void() },
      detail: {
        tags: ['Video Channels'],
        summary: 'Remove a channel collaborator',
        description:
          '**PeerTube >= 8.0** Only the channel owner or the collaborator themselves can remove a collaborator from a channel',
        operationId: 'removeVideoChannelCollaborator',
        security: [{ OAuth2: [] }],
      },
    },
  )
