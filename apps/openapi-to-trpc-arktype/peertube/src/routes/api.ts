import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbuseMessageSchema,
  AbuseSchema,
  AbuseStateSetSchema,
  AccountBlockSchema,
  AccountSchema,
  ActorImageSchema,
  AddUserResponseSchema,
  AddUserSchema,
  AddVideoPasswordsSchema,
  AuditLogActionSchema,
  AuditLogEntityTypeSchema,
  AuditLogSchema,
  AutoMuteListSchema,
  AutomaticTagAvailableSchema,
  BlockStatusSchema,
  BlocklistSubscriptionSchema,
  ChangeOwnershipSchema,
  ChangeOwnershipStateSchema,
  ChannelActivityListResponseSchema,
  CommentAutoTagPoliciesSchema,
  CommentThreadPostResponseSchema,
  CommentThreadResponseSchema,
  CurrentPasswordSchema,
  CustomHomepageSchema,
  FollowSchema,
  GetMeVideoRatingSchema,
  IdSchema,
  JobSchema,
  JobTypeSchema,
  LiveScheduleSchema,
  LiveVideoDVRWindowSchema,
  LiveVideoLatencyModeSchema,
  LiveVideoReplaySettingsSchema,
  LiveVideoResponseSchema,
  LiveVideoSessionResponseSchema,
  NSFWFlagSchema,
  NewFeatureInfoTypeSchema,
  NotificationListResponseSchema,
  NotificationTypeSchema,
  OAuthClientSchema,
  PasswordSchema,
  PlaybackMetricCreateSchema,
  PlayerChannelSettingsSchema,
  PlayerThemeChannelSettingSchema,
  PlayerThemeVideoSettingSchema,
  PlayerVideoSettingsSchema,
  PluginResponseSchema,
  PluginSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  RequestTwoFactorResponseSchema,
  RunnerJobAdminSchema,
  RunnerJobPayloadSchema,
  RunnerJobSchema,
  RunnerJobStateSchema,
  RunnerJobTypeSchema,
  RunnerRegistrationTokenSchema,
  RunnerSchema,
  RunnerVersionSchema,
  SendClientLogSchema,
  ServerBlockSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  ServerConfigSchema,
  ServerStatsSchema,
  ShortUUIDSchema,
  StoryboardSchema,
  TokenSessionSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UserAdminFlagsSchema,
  UserExportStateSchema,
  UserImportStateSchema,
  UserNotificationSettingsSchema,
  UserRegistrationRequestSchema,
  UserRegistrationSchema,
  UserRegistrationStateSchema,
  UserRoleSchema,
  UserSchema,
  UserWithStatsSchema,
  VideoAIUsageSetSchema,
  VideoAutoTagPoliciesSchema,
  VideoBlacklistSchema,
  VideoCaptionSchema,
  VideoCategorySetSchema,
  VideoChannelCollaboratorSchema,
  VideoChannelCreateSchema,
  VideoChannelListSchema,
  VideoChannelSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelSyncListSchema,
  VideoChannelSyncSchema,
  VideoChannelUpdateSchema,
  VideoChaptersSchema,
  VideoCommentForOwnerOrAdminSchema,
  VideoCommentThreadTreeSchema,
  VideoDetailsSchema,
  VideoEmbedPrivacySchema,
  VideoImportsListSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoListResponseSchema,
  VideoPasswordListSchema,
  VideoPlaylistSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
  VideoRatingSchema,
  VideoRecommendationScopeSetSchema,
  VideoRedundancySchema,
  VideoSchema,
  VideoSourceSchema,
  VideoStatsOverallSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  VideoStatsUserAgentDeviceSchema,
  VideoStatsUserAgentSchema,
  VideoTokenResponseSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
  WatchedWordsListsSchema,
  WatchedWordsSubscriptionSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1AccountsName: t.procedure
    .input(type({ name: 'string' }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideos: t.procedure
    .input(
      type({
        name: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': NSFWFlagSchema,
        'nsfwFlagsExcluded?': NSFWFlagSchema,
        'aiUsageOneOf?': type(VideoAIUsageSetSchema).or(type(VideoAIUsageSetSchema).array()),
        'isLive?': 'boolean',
        'includeScheduledLive?': 'boolean',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8 | 16 | 32',
        'hasHLSFiles?': 'boolean',
        'hasWebVideoFiles?': 'boolean',
        'host?': 'string',
        'autoTagOneOf?': 'string | string[]',
        'stateOneOf?': 'unknown | unknown[]',
        'privacyOneOf?': VideoPrivacySetSchema,
        'excludeAlreadyWatched?': 'boolean',
        'search?': 'string',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameFollowers: t.procedure
    .input(
      type({
        name: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'createdAt'",
        'search?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Accounts: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(AccountSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Config: t.procedure.output(ServerConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigAbout: t.procedure.output(ServerConfigAboutSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigCustom: t.procedure.output(ServerConfigCustomSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1ConfigCustom: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ConfigCustom: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfigInstanceBannerPick: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ConfigInstanceBanner: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfigInstanceAvatarPick: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ConfigInstanceAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ConfigInstanceLogoLogoTypePick: t.procedure
    .input(type({ logoType: "'favicon' | 'header-wide' | 'header-square' | 'opengraph'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ConfigInstanceLogoLogoType: t.procedure
    .input(type({ logoType: "'favicon' | 'header-wide' | 'header-square' | 'opengraph'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomPagesHomepageInstance: t.procedure.output(CustomHomepageSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1CustomPagesHomepageInstance: t.procedure
    .input(
      type({
        'content?': type('string').describe(
          'content of the homepage, that will be injected in the client',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsPause: t.procedure
    .input(
      type({
        'processRoles?': type(type("'primary' | 'secondary'").array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Roles of the PeerTube processes that must pause their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsResume: t.procedure
    .input(
      type({
        'processRoles?': type(type("'primary' | 'secondary'").array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Roles of the PeerTube processes that must resume their job queue. Defaults to all the roles. Other processes are notified asynchronously.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobsState: t.procedure
    .input(
      type({
        state: "'' | 'active' | 'completed' | 'failed' | 'waiting' | 'delayed'",
        'jobType?': JobTypeSchema,
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(type(JobSchema).array()).and(type('unknown[] <= 100')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1JobsJobTypeJobIdCancel: t.procedure
    .input(type({ jobType: JobTypeSchema, jobId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowers: t.procedure
    .input(
      type({
        'state?': "'pending' | 'accepted'",
        'actorType?': "'Person' | 'Application' | 'Group' | 'Service' | 'Organization'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowersHandle: t.procedure
    .input(type({ handle: 'string.email' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersHandleReject: t.procedure
    .input(type({ handle: 'string.email' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersHandleAccept: t.procedure
    .input(type({ handle: 'string.email' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerFollowing: t.procedure
    .input(
      type({
        'state?': "'pending' | 'accepted'",
        'actorType?': "'Person' | 'Application' | 'Group' | 'Service' | 'Organization'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowing: t.procedure
    .input(
      type({
        'hosts?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'handles?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowingHostOrHandle: t.procedure
    .input(type({ hostOrHandle: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Users: t.procedure
    .input(
      type({
        'search?': 'string',
        'blocked?': 'boolean',
        'role?': UserRoleSchema,
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-id' | '-username' | '-createdAt'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(AddUserSchema)
    .output(AddUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersId: t.procedure
    .input(type({ id: IdSchema, 'withStats?': 'boolean' }))
    .output(type(UserSchema).or(UserWithStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersId: t.procedure
    .input(
      type({
        id: IdSchema,
        'email?': type('unknown').describe('The updated email of the user'),
        'emailVerified?': type('boolean').describe('Set the email as verified'),
        'videoQuota?': type('number.integer').describe(
          'The updated video quota of the user in bytes',
        ),
        'videoQuotaDaily?': type('number.integer').describe(
          'The updated daily video quota of the user in bytes',
        ),
        'pluginAuth?': type('string | null').describe(
          'The auth plugin to use to authenticate the user',
        ),
        'role?': UserRoleSchema,
        'adminFlags?': UserAdminFlagsSchema,
        'password?': PasswordSchema,
        'currentPassword?': CurrentPasswordSchema.describe(
          'Required to give the administrator role, or to change the password, email or auth plugin of an administrator, see [password confirmation](https://docs.joinpeertube.org/api-rest-reference/api.html#password-confirmation)\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersIdBlock: t.procedure
    .input(
      type({
        id: IdSchema,
        'reason?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Optional reason for blocking the user'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdUnblock: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1OauthClientsLocal: t.procedure.output(OAuthClientSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersToken: t.procedure
    .output(
      type({
        'token_type?': 'string',
        'access_token?': type('string').describe('valid for 1 day'),
        'refresh_token?': type('string').describe('valid for 2 weeks'),
        'expires_in?': 'number.integer >= 0',
        'refresh_token_expires_in?': 'number.integer >= 0',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRevokeToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersIdTokenSessions: t.procedure
    .input(type({ id: IdSchema }))
    .output(type({ 'total?': 'number.integer', 'data?': type(TokenSessionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTokenSessionsTokenSessionIdRevoke: t.procedure
    .input(type({ id: IdSchema, tokenSessionId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskSendVerifyEmail: t.procedure
    .input(type({ email: type('string').describe('User email') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsAskSendVerifyEmail: t.procedure
    .input(type({ email: type('string').describe('Registration email') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdVerifyEmail: t.procedure
    .input(type({ id: IdSchema, verificationString: 'string.url', 'isPendingEmail?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: t.procedure
    .input(type({ registrationId: IdSchema, verificationString: 'string.url' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersAskResetPassword: t.procedure
    .input(type({ email: type('string').describe('User email') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdResetPassword: t.procedure
    .input(type({ id: IdSchema, verificationString: 'string.url', password: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorRequest: t.procedure
    .input(
      type({
        id: IdSchema,
        'currentPassword?': type('string').describe('Password of the currently authenticated user'),
      }),
    )
    .output(type(RequestTwoFactorResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorConfirmRequest: t.procedure
    .input(
      type({
        id: IdSchema,
        requestToken: type('string').describe('Token to identify the two factor request'),
        otpToken: type('string').describe('OTP token generated by the app'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorDisable: t.procedure
    .input(
      type({
        id: IdSchema,
        'currentPassword?': type('string').describe(
          'Password of the currently authenticated user. Users of an id and pass auth plugin must use the password they log in with',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(type({ userId: IdSchema, upload_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(
      type({
        userId: IdSchema,
        'filename?': type('string').describe('Archive filename including extension'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdImportsImportResumable: t.procedure
    .input(type({ userId: IdSchema, upload_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdImportsLatest: t.procedure
    .input(type({ userId: IdSchema }))
    .output(
      type({
        'id?': 'number.integer',
        'state?': type({ 'id?': UserImportStateSchema, 'label?': 'string' }),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdExportsRequest: t.procedure
    .input(
      type({
        userId: IdSchema,
        'withVideoFiles?': type('boolean').describe(
          'Whether to include video files in the archive',
        ),
      }),
    )
    .output(type({ 'export?': type({ 'id?': 'number.integer' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdExports: t.procedure
    .input(type({ userId: IdSchema }))
    .output(
      type({
        'id?': 'number.integer',
        'state?': type({ 'id?': UserExportStateSchema, 'label?': 'string' }),
        'size?': type('number.integer').describe('Size of the archive file in bytes'),
        'privateDownloadUrl?': type('string').describe(
          'This URL already contains the JWT token, so no additional authentication credentials are required',
        ),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'expiresOn?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdExportsId: t.procedure
    .input(type({ userId: IdSchema, id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.output(type(UserSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersMe: t.procedure.input(UpdateMeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1UsersMe: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersMeVideosComments: t.procedure
    .input(
      type({
        'search?': 'string',
        'searchAccount?': 'string',
        'searchVideo?': 'string',
        'videoId?': 'number.integer',
        'videoChannelId?': 'number.integer',
        'autoTagOneOf?': 'string | string[]',
        'isHeldForReview?': 'boolean',
        'includeCollaborations?': 'boolean',
      }),
    )
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(VideoCommentForOwnerOrAdminSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosImports: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'includeCollaborations?': 'boolean',
        'videoId?': 'number.integer',
        'targetUrl?': 'string',
        'videoChannelSyncId?': 'number',
        'search?': 'string',
        'stateOneOf?': 'unknown[]',
      }),
    )
    .output(VideoImportsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoQuotaUsed: t.procedure
    .output(
      type({
        'videoQuotaUsed?': type('number').describe('The user video quota used so far in bytes'),
        'videoQuotaUsedDaily?': type('number').describe('The user video quota used today in bytes'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosVideoIdOrUUIDRating: t.procedure
    .input(type({ videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(GetMeVideoRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideos: t.procedure
    .input(
      type({
        'channelNameOneOf?': 'string | string[]',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': NSFWFlagSchema,
        'nsfwFlagsExcluded?': NSFWFlagSchema,
        'aiUsageOneOf?': type(VideoAIUsageSetSchema).or(type(VideoAIUsageSetSchema).array()),
        'isLive?': 'boolean',
        'includeScheduledLive?': 'boolean',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8 | 16 | 32',
        'hasHLSFiles?': 'boolean',
        'hasWebVideoFiles?': 'boolean',
        'host?': 'string',
        'autoTagOneOf?': 'string | string[]',
        'stateOneOf?': 'unknown | unknown[]',
        'privacyOneOf?': VideoPrivacySetSchema,
        'excludeAlreadyWatched?': 'boolean',
        'search?': 'string',
        'includeCollaborations?': 'boolean',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptions: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-id' | '-createdAt' | '-channelUpdatedAt'",
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeSubscriptions: t.procedure
    .input(type({ uri: type('string.url').describe('uri of the video channels to subscribe to') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsExist: t.procedure
    .input(type({ uris: 'string.url[]' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsVideos: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': NSFWFlagSchema,
        'nsfwFlagsExcluded?': NSFWFlagSchema,
        'aiUsageOneOf?': type(VideoAIUsageSetSchema).or(type(VideoAIUsageSetSchema).array()),
        'isLive?': 'boolean',
        'includeScheduledLive?': 'boolean',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8 | 16 | 32',
        'hasHLSFiles?': 'boolean',
        'hasWebVideoFiles?': 'boolean',
        'host?': 'string',
        'autoTagOneOf?': 'string | string[]',
        'stateOneOf?': 'unknown | unknown[]',
        'privacyOneOf?': VideoPrivacySetSchema,
        'excludeAlreadyWatched?': 'boolean',
        'search?': 'string',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(type({ subscriptionHandle: 'string' }))
    .output(VideoChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeSubscriptionsSubscriptionHandle: t.procedure
    .input(type({ subscriptionHandle: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeNotifications: t.procedure
    .input(
      type({
        'typeOneOf?': type(NotificationTypeSchema).array(),
        'unread?': 'boolean',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(NotificationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsRead: t.procedure
    .input(
      type({ ids: type('number.integer[]').describe('ids of the notifications to mark as read') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNotificationsReadAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersMeNotificationSettings: t.procedure
    .input(UserNotificationSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeNewFeatureInfoRead: t.procedure
    .input(type({ feature: NewFeatureInfoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeHistoryVideos: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'search?': 'string',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeHistoryVideosVideoIdOrUUID: t.procedure
    .input(type({ videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeHistoryVideosRemove: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersMeAvatarPick: t.procedure
    .output(type({ 'avatars?': type(ActorImageSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersRegister: t.procedure
    .input(
      type(RegisterUserSchema).and(
        type({
          'registrationReason?': type('string').describe(
            'reason for the user to register on the instance, stored if a plugin requires approval of this registration',
          ),
        }),
      ),
    )
    .output(type({ 'state?': type({ 'id?': UserRegistrationStateSchema, 'label?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRequest: t.procedure
    .input(UserRegistrationRequestSchema)
    .output(type({ 'state?': type({ 'id?': UserRegistrationStateSchema, 'label?': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdAccept: t.procedure
    .input(
      type({
        registrationId: IdSchema,
        moderationResponse: type('string').describe('Moderation response to send to the user'),
        'preventEmailDelivery?': type('boolean').describe(
          "Set it to true if you don't want PeerTube to send an email to the user",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRegistrationIdReject: t.procedure
    .input(
      type({
        registrationId: IdSchema,
        moderationResponse: type('string').describe('Moderation response to send to the user'),
        'preventEmailDelivery?': type('boolean').describe(
          "Set it to true if you don't want PeerTube to send an email to the user",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersRegistrationsRegistrationId: t.procedure
    .input(type({ registrationId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersRegistrations: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'search?': 'string',
        'sort?': "'-createdAt' | 'createdAt' | 'state' | '-state'",
        'stateOneOf?': type(UserRegistrationStateSchema).array(),
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(UserRegistrationSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosOwnership: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-createdAt' | 'createdAt'",
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdAccept: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        channelId: type('number.integer').describe(
          'Target channel id owned by the authenticated user',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdRefuse: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosOwnershipId: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosVideoIdOrUUIDOwnership: t.procedure
    .input(
      type({
        videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'state?': ChangeOwnershipStateSchema,
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-createdAt' | 'createdAt'",
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosVideoIdOrUUIDGiveOwnership: t.procedure
    .input(
      type({
        videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        username: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsOwnership: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-createdAt' | 'createdAt'",
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsOwnershipIdAccept: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsOwnershipIdRefuse: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsOwnershipId: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleOwnership: t.procedure
    .input(
      type({
        channelHandle: 'string',
        'state?': ChangeOwnershipStateSchema,
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-createdAt' | 'createdAt'",
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(ChangeOwnershipSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleGiveOwnership: t.procedure
    .input(type({ channelHandle: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdToken: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdStudioEdit: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdDuplicate: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'))
          .describe(
            'Name of the copy. Defaults to the name of the source video followed by "(Copy)"',
          ),
      }),
    )
    .output(VideoUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Videos: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': NSFWFlagSchema,
        'nsfwFlagsExcluded?': NSFWFlagSchema,
        'aiUsageOneOf?': type(VideoAIUsageSetSchema).or(type(VideoAIUsageSetSchema).array()),
        'isLive?': 'boolean',
        'includeScheduledLive?': 'boolean',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8 | 16 | 32',
        'hasHLSFiles?': 'boolean',
        'hasWebVideoFiles?': 'boolean',
        'host?': 'string',
        'autoTagOneOf?': 'string | string[]',
        'stateOneOf?': 'unknown | unknown[]',
        'privacyOneOf?': VideoPrivacySetSchema,
        'excludeAlreadyWatched?': 'boolean',
        'search?': 'string',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RecommendationsVideos: t.procedure
    .input(
      type({
        'scope?': VideoRecommendationScopeSetSchema,
        'videoId?': type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'count?': 'number.integer >= 1 & number.integer <= 30',
        'excludeVideoIds?': type(type(IdSchema).array()).and(type('unknown[] <= 50')),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': NSFWFlagSchema,
        'nsfwFlagsExcluded?': NSFWFlagSchema,
        'aiUsageOneOf?': type(VideoAIUsageSetSchema).or(type(VideoAIUsageSetSchema).array()),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosCategories: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLicences: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLanguages: t.procedure
    .input(type({ 'scope?': "'subtitle'" }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosPrivacies: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosId: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosId: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosId: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdViews: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        currentTime: type('number.integer').describe('timestamp within the video, in seconds'),
        'viewEvent?': type("'seek'").describe(
          'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
        ),
        'sessionId?': type('string').describe(
          'Optional param to represent the current viewer session. Used by the backend to properly count one view per session per video. PeerTube admin can configure the server to not trust this `sessionId` parameter but use the request IP address instead to identify a viewer.\n',
        ),
        'client?': type('string').describe(
          'Client software used to watch the video. For example "Firefox", "PeerTube Approval Android", etc.\n',
        ),
        'device?': VideoStatsUserAgentDeviceSchema.describe(
          'Device used to watch the video. For example "desktop", "mobile", "smarttv", etc.\n',
        ),
        'operatingSystem?': type('string').describe(
          'Operating system used to watch the video. For example "Windows", "Ubuntu", etc.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsOverall: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(VideoStatsOverallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsUserAgent: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(VideoStatsUserAgentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsRetention: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoStatsRetentionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStatsTimeseriesMetric: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        metric: "'viewers' | 'aggregateWatchTime'",
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(VideoStatsTimeserieSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosUpload: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1VideosUploadResumable: t.procedure
    .input(type({ upload_id: 'string' }))
    .output(VideoUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosUploadResumable: t.procedure
    .input(VideoUploadRequestResumableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosUploadResumable: t.procedure
    .input(type({ upload_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosImports: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdCancel: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdRetry: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosIdImportRetry: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosImportsId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosLive: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLiveId: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(LiveVideoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosLiveId: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'saveReplay?': 'boolean',
        'replaySettings?': LiveVideoReplaySettingsSchema,
        'permanentLive?': type('boolean').describe(
          'User can stream multiple times in a permanent live',
        ),
        'latencyMode?': LiveVideoLatencyModeSchema.describe(
          'User can select live latency mode if enabled by the instance',
        ),
        'dvrWindow?': LiveVideoDVRWindowSchema,
        'schedules?': type(type(LiveScheduleSchema).array()).and(type('unknown[] <= 10')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveIdSessions: t.procedure
    .input(
      type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), 'sort?': 'string' }),
    )
    .output(
      type({ 'total?': 'number.integer', 'data?': type(LiveVideoSessionResponseSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdLiveSession: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(LiveVideoSessionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdSource: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdSourceFile: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), upload_id: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'filename?': type('string').describe('Video filename including extension'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdSourceReplaceResumable: t.procedure
    .input(
      type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), upload_id: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeAbuses: t.procedure
    .input(
      type({
        'id?': 'number.integer',
        'state?': AbuseStateSetSchema,
        'sort?': "'-id' | '-createdAt' | '-state'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(AbuseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Abuses: t.procedure
    .input(
      type({
        'id?': 'number.integer',
        'predefinedReason?': PredefinedAbuseReasonsSchema,
        'search?': 'string',
        'state?': AbuseStateSetSchema,
        'searchReporter?': 'string',
        'searchReportee?': 'string',
        'searchVideo?': 'string',
        'searchVideoChannel?': 'string',
        'videoIs?': "'deleted' | 'blacklisted'",
        'filter?': "'video' | 'comment' | 'account'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-id' | '-createdAt' | '-state'",
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(AbuseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Abuses: t.procedure
    .input(
      type({
        reason: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Reason why the user reports this video'),
        'predefinedReasons?': PredefinedAbuseReasonsSchema,
        'video?': type({
          'id?': type('unknown').describe('Video id to report'),
          'startAt?': type('number.integer >= 0').describe(
            'Timestamp in the video that marks the beginning of the report',
          ),
          'endAt?': type('number.integer >= 0').describe(
            'Timestamp in the video that marks the ending of the report',
          ),
        }),
        'comment?': type({
          'id?': IdSchema.describe('Comment id to report'),
          'videoUUID?': type('string.uuid').describe(
            'UUID of the video of the comment, required to report a comment of an unlisted video',
          ),
        }),
        'account?': type({ 'id?': type('number.integer').describe('Account id to report') }),
      }),
    )
    .output(type({ 'abuse?': type({ 'id?': IdSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AbusesAbuseId: t.procedure
    .input(
      type({
        abuseId: IdSchema,
        'state?': AbuseStateSetSchema,
        'moderationComment?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Update the report comment visible only to the moderation team'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseId: t.procedure.input(type({ abuseId: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AbusesAbuseIdMessages: t.procedure
    .input(type({ abuseId: IdSchema }))
    .output(type({ 'total?': 'number.integer', 'data?': type(AbuseMessageSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AbusesAbuseIdMessages: t.procedure
    .input(
      type({
        abuseId: IdSchema,
        message: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Message to send'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AbusesAbuseIdMessagesAbuseMessageId: t.procedure
    .input(type({ abuseId: IdSchema, abuseMessageId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdBlacklist: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'reason?': type('string').describe('Reason for the block (displayed publicly)'),
        'internalNote?': type('string').describe('Internal note for moderators/admins'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdBlacklist: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'reason?': type('string').describe('Reason for the block (public)'),
        'unfederate?': type('boolean').describe('Whether to unfederate the video'),
        'internalNote?': type('string').describe('Internal note for moderators/admins'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdBlacklist: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosBlacklist: t.procedure
    .input(
      type({
        'type?': '1 | 2',
        'search?': 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?':
          "'-id' | 'name' | '-duration' | '-views' | '-likes' | '-dislikes' | '-uuid' | '-createdAt'",
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(VideoBlacklistSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdStoryboards: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(type({ 'storyboards?': type(StoryboardSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCaptions: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(type({ 'total?': 'number.integer', 'data?': type(VideoCaptionSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCaptionsGenerate: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'forceTranscription?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        captionLanguage: VideoLanguageSetSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCaptionsCaptionLanguage: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        captionLanguage: VideoLanguageSetSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdChapters: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoChaptersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdChapters: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'chapters?': type(
          type(type({ 'title?': 'string', 'timecode?': 'number.integer' })).array(),
        ).and(type('unknown[] <= 500')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdEmbedPrivacy: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(
      type({
        'policy?': type({ 'id?': VideoEmbedPrivacySchema, 'label?': 'string' }),
        'domains?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdEmbedPrivacy: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'policy?': VideoEmbedPrivacySchema,
        'domains?': type('string[]').and(type('unknown[] <= 500')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdEmbedPrivacyAllowed: t.procedure
    .input(
      type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), domain: 'string' }),
    )
    .output(
      type({
        'domainAllowed?': 'boolean',
        'userBypassAllowed?': type('boolean | null').describe(
          'Whether the user can bypass embed restrictions for this video, either because they are the owner/editor of the video or because they have a moderator or admin role',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdPasswords: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(VideoPasswordListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdPasswords: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'passwords?': AddVideoPasswordsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdPasswords: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'password?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdPasswordsPasswordId: t.procedure
    .input(
      type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), passwordId: IdSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannels: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannels: t.procedure
    .input(VideoChannelCreateSchema)
    .output(type({ 'videoChannel?': type({ 'id?': IdSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandle: t.procedure
    .input(type({ channelHandle: 'string' }))
    .output(VideoChannelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoChannelsChannelHandle: t.procedure
    .input(type({ channelHandle: 'string', body: VideoChannelUpdateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandle: t.procedure
    .input(type({ channelHandle: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideos: t.procedure
    .input(
      type({
        channelHandle: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': NSFWFlagSchema,
        'nsfwFlagsExcluded?': NSFWFlagSchema,
        'aiUsageOneOf?': type(VideoAIUsageSetSchema).or(type(VideoAIUsageSetSchema).array()),
        'isLive?': 'boolean',
        'includeScheduledLive?': 'boolean',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8 | 16 | 32',
        'hasHLSFiles?': 'boolean',
        'hasWebVideoFiles?': 'boolean',
        'host?': 'string',
        'autoTagOneOf?': 'string | string[]',
        'stateOneOf?': 'unknown | unknown[]',
        'privacyOneOf?': VideoPrivacySetSchema,
        'excludeAlreadyWatched?': 'boolean',
        'search?': 'string',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleActivities: t.procedure
    .input(
      type({
        channelHandle: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(ChannelActivityListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideoPlaylists: t.procedure
    .input(
      type({
        channelHandle: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'playlistType?': VideoPlaylistTypeSetSchema,
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleVideoPlaylistsReorder: t.procedure
    .input(
      type({
        channelHandle: 'string',
        startPosition: type('number.integer >= 1').describe(
          'Start position of the element to reorder',
        ),
        insertAfterPosition: type('number.integer >= 0').describe(
          'New position for the block to reorder, to add the block before the first element',
        ),
        'reorderLength?': type('number.integer >= 1').describe(
          'How many element from `startPosition` to reorder',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleFollowers: t.procedure
    .input(
      type({
        channelHandle: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'createdAt'",
        'search?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(FollowSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleAvatarPick: t.procedure
    .input(type({ channelHandle: 'string' }))
    .output(type({ 'avatars?': type(ActorImageSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleAvatar: t.procedure
    .input(type({ channelHandle: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleBannerPick: t.procedure
    .input(type({ channelHandle: 'string' }))
    .output(type({ 'banners?': type(ActorImageSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleBanner: t.procedure
    .input(type({ channelHandle: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleImportVideos: t.procedure
    .input(
      type({
        channelHandle: 'string',
        externalChannelUrl: 'string',
        'videoChannelSyncId?': type('number.integer').describe(
          'If part of a channel sync process, specify its id to assign video imports to this channel synchronization',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncs: t.procedure
    .input(VideoChannelSyncCreateSchema)
    .output(type({ 'videoChannelSync?': VideoChannelSyncSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelSyncsChannelSyncId: t.procedure
    .input(type({ channelSyncId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelSyncsChannelSyncIdSync: t.procedure
    .input(type({ channelSyncId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlayerSettingsVideosId: t.procedure
    .input(
      type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), 'raw?': 'boolean' }),
    )
    .output(PlayerVideoSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlayerSettingsVideosId: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        theme: PlayerThemeVideoSettingSchema,
      }),
    )
    .output(PlayerVideoSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PlayerSettingsVideoChannelsChannelHandle: t.procedure
    .input(type({ channelHandle: 'string', 'raw?': 'boolean' }))
    .output(PlayerChannelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PlayerSettingsVideoChannelsChannelHandle: t.procedure
    .input(type({ channelHandle: 'string', theme: PlayerThemeChannelSettingSchema }))
    .output(PlayerChannelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPrivacies: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideoPlaylists: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'playlistType?': VideoPlaylistTypeSetSchema,
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylists: t.procedure
    .output(
      type({
        'videoPlaylist?': type({ 'id?': IdSchema, 'uuid?': UUIDv4Schema, 'shortUUID?': 'unknown' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(type({ playlistId: IdSchema }))
    .output(VideoPlaylistSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(type({ playlistId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistId: t.procedure
    .input(type({ playlistId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      type({
        playlistId: IdSchema,
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(
          type(
            type({
              'id?': IdSchema.describe('Playlist element id'),
              'position?': 'number.integer',
              'startTimestamp?': 'number.integer | null',
              'stopTimestamp?': 'number.integer | null',
              'video?': VideoSchema,
            }),
          ).array(),
        ).and(type('unknown[] <= 100')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      type({
        playlistId: IdSchema,
        videoId: type('unknown | unknown').describe('Video to add in the playlist'),
        'startTimestamp?': type('number.integer').describe(
          'Start the video at this specific timestamp',
        ),
        'stopTimestamp?': type('number.integer').describe(
          'Stop the video at this specific timestamp',
        ),
      }),
    )
    .output(type({ 'videoPlaylistElement?': type({ 'id?': 'number.integer' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideosReorder: t.procedure
    .input(
      type({
        playlistId: IdSchema,
        startPosition: type('number.integer >= 1').describe(
          'Start position of the element to reorder',
        ),
        insertAfterPosition: type('number.integer >= 0').describe(
          'New position for the block to reorder, to add the block before the first element',
        ),
        'reorderLength?': type('number.integer >= 1').describe(
          'How many element from `startPosition` to reorder',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(
      type({
        playlistId: IdSchema,
        playlistElementId: IdSchema,
        'startTimestamp?': type('number.integer').describe(
          'Start the video at this specific timestamp',
        ),
        'stopTimestamp?': type('number.integer').describe(
          'Stop the video at this specific timestamp',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoPlaylistsPlaylistIdVideosPlaylistElementId: t.procedure
    .input(type({ playlistId: IdSchema, playlistElementId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideoPlaylistsVideosExist: t.procedure
    .input(type({ videoIds: 'unknown[]' }))
    .output(
      type({
        'videoId?': type(
          type({
            'playlistElementId?': 'number.integer',
            'playlistId?': 'number.integer',
            'startTimestamp?': 'number.integer | null',
            'stopTimestamp?': 'number.integer | null',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoPlaylists: t.procedure
    .input(
      type({
        name: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'search?': 'string',
        'playlistType?': VideoPlaylistTypeSetSchema,
        'includeCollaborations?': 'boolean',
        'channelNameOneOf?': 'string | string[]',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannels: t.procedure
    .input(
      type({
        name: 'string',
        'withStats?': 'boolean',
        'statsDays?': '30 | 90 | 365 | 0',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'search?': 'string',
        'sort?': 'string',
        'includeCollaborations?': 'boolean',
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannelSyncs: t.procedure
    .input(
      type({
        name: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'includeCollaborations?': 'boolean',
      }),
    )
    .output(VideoChannelSyncListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameRatings: t.procedure
    .input(
      type({
        name: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'rating?': "'like' | 'dislike'",
      }),
    )
    .output(type(VideoRatingSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreads: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-createdAt' | '-totalReplies'",
      }),
    )
    .output(CommentThreadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentThreads: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), text: 'unknown' }))
    .output(CommentThreadPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentThreadsThreadId: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        threadId: 'number.integer',
        'maxDepth?': 'number.integer >= 1 & number.integer <= 10',
        'repliesPerLevel?': 'number.integer >= 1 & number.integer <= 30',
      }),
    )
    .output(VideoCommentThreadTreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCommentsCommentIdReplies: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        commentId: IdSchema,
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'createdAt' | '-createdAt'",
        'maxDepth?': 'number.integer >= 1 & number.integer <= 10',
        'repliesPerLevel?': 'number.integer >= 1 & number.integer <= 30',
      }),
    )
    .output(
      type({
        'total?': type('number.integer').describe('Total number of direct replies of the comment'),
        'data?': type(VideoCommentThreadTreeSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosComments: t.procedure
    .input(
      type({
        'search?': 'string',
        'searchAccount?': 'string',
        'searchVideo?': 'string',
        'videoId?': 'number.integer',
        'videoChannelId?': 'number.integer',
        'autoTagOneOf?': 'string | string[]',
        'isLocal?': 'boolean',
        'onLocalVideo?': 'boolean',
        'includeMuted?': 'boolean',
      }),
    )
    .output(
      type({
        'total?': 'number.integer',
        'data?': type(VideoCommentForOwnerOrAdminSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        commentId: IdSchema,
        text: 'unknown',
      }),
    )
    .output(CommentThreadPostResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdCommentsCommentId: t.procedure
    .input(
      type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), commentId: IdSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdCommentsCommentIdApprove: t.procedure
    .input(
      type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema), commentId: IdSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdRate: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        rating: "'like' | 'dislike'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdHls: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdWebVideos: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdTranscoding: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        transcodingType: "'hls' | 'web-video'",
        'forceTranscoding?': type('boolean').describe(
          'If the video is stuck in transcoding state, do it anyway',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideos: t.procedure
    .input(
      type({
        search: 'string',
        'uuids?': 'unknown',
        'searchTarget?': "'local' | 'search-index'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'skipCount?': "'true' | 'false'",
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-comments' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
        'nsfw?': "'true' | 'false'",
        'nsfwFlagsIncluded?': NSFWFlagSchema,
        'nsfwFlagsExcluded?': NSFWFlagSchema,
        'aiUsageOneOf?': type(VideoAIUsageSetSchema).or(type(VideoAIUsageSetSchema).array()),
        'isLive?': 'boolean',
        'includeScheduledLive?': 'boolean',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8 | 16 | 32',
        'hasHLSFiles?': 'boolean',
        'hasWebVideoFiles?': 'boolean',
        'host?': 'string',
        'autoTagOneOf?': 'string | string[]',
        'stateOneOf?': 'unknown | unknown[]',
        'privacyOneOf?': VideoPrivacySetSchema,
        'excludeAlreadyWatched?': 'boolean',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'originallyPublishedStartDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'originallyPublishedEndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'durationMin?': 'number.integer',
        'durationMax?': 'number.integer',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoChannels: t.procedure
    .input(
      type({
        search: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'searchTarget?': "'local' | 'search-index'",
        'sort?': 'string',
        'host?': 'string',
        'handles?': 'unknown',
      }),
    )
    .output(VideoChannelListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideoPlaylists: t.procedure
    .input(
      type({
        search: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'searchTarget?': "'local' | 'search-index'",
        'sort?': 'string',
        'host?': 'string',
        'uuids?': 'unknown',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(VideoPlaylistSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlocklistStatus: t.procedure
    .input(type({ 'accounts?': 'string[]', 'hosts?': 'string[]' }))
    .output(BlockStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeBlocklistAccounts: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'search?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(AccountBlockSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeBlocklistAccounts: t.procedure
    .input(
      type({ accountName: type('string').describe('Account name to block (format: name@host)') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeBlocklistAccountsAccountName: t.procedure
    .input(type({ accountName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeBlocklistServers: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'search?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(ServerBlockSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersMeBlocklistServers: t.procedure
    .input(type({ host: type('string').describe('Server host to block') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeBlocklistServersHost: t.procedure
    .input(type({ host: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistAccounts: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'subscriptionName?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(AccountBlockSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistAccounts: t.procedure
    .input(
      type({
        accountName: type('string').describe('account to block, in the form `username@domain`'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistAccountsAccountName: t.procedure
    .input(type({ accountName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistServers: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'subscriptionName?': 'string',
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(ServerBlockSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistServers: t.procedure
    .input(
      type({
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ).describe('server domain to block'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistServersHost: t.procedure
    .input(
      type({
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistSubscriptions: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({ 'total?': 'number.integer', 'data?': type(BlocklistSubscriptionSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerBlocklistSubscriptions: t.procedure
    .input(type({ url: 'string.url' }))
    .output(BlocklistSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerBlocklistSubscriptionsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerBlocklistPublicLog: t.procedure
    .input(
      type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(AutoMuteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ServerRedundancyHost: t.procedure
    .input(
      type({
        host: type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
        redundancyAllowed: type('boolean').describe("allow mirroring of the host's local videos"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerRedundancyVideos: t.procedure
    .input(
      type({
        target: "'my-videos' | 'remote-videos'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'name'",
      }),
    )
    .output(type(VideoRedundancySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerRedundancyVideos: t.procedure.input(type({ videoId: 'unknown' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1ServerRedundancyVideosRedundancyId: t.procedure
    .input(type({ redundancyId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerStats: t.procedure.output(ServerStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ServerContact: t.procedure
    .input(
      type({
        fromName: type('string').describe('Display name of the sender'),
        fromEmail: type('string.email').describe('Email address of the sender'),
        'subject?': type('string').describe('Subject of the message'),
        body: type('string').describe('Message body'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ServerDebug: t.procedure
    .output(
      type({
        'ip?': 'string',
        'activityPubMessagesWaiting?': 'number.integer',
        'secondariesUp?': type('number.integer').describe(
          'Number of secondary processes that recently sent a heartbeat',
        ),
        'processes?': type(
          type({
            'id?': 'string',
            'role?': "'primary' | 'secondary'",
            'hostname?': 'string',
            'pid?': 'number.integer',
            'version?': 'string',
            'startedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('When the process started to serve requests'),
            'lastSeenAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          }),
        )
          .array()
          .describe('Processes of the platform that recently sent a heartbeat, the primary first'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerDebugRunCommand: t.procedure
    .input(
      type(
        type({
          command:
            "'remove-dandling-resumable-uploads' | 'remove-expired-user-exports' | 'process-video-stats-buffer' | 'process-video-viewers' | 'process-update-videos-scheduler' | 'process-video-channel-sync-latest' | 'process-remove-old-stats' | 'process-video-files-lifecycle'",
        }),
      ).or(type({ command: "'test-emails'", email: 'string.email' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerLogsClient: t.procedure.input(SendClientLogSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ServerLogs: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ServerAuditLogs: t.procedure
    .input(
      type({
        'format?': "'array' | 'list'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'-createdAt' | 'createdAt'",
        'search?': 'string',
        'entityType?': AuditLogEntityTypeSchema,
        'entityId?': 'number.integer',
        'action?': AuditLogActionSchema,
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type(type(AuditLogSchema).array().describe('Default `array` format')).or(
        type({ 'total?': 'number.integer', 'data?': type(AuditLogSchema).array() }).describe(
          '`list` format',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Plugins: t.procedure
    .input(
      type({
        'pluginType?': 'number.integer',
        'uninstalled?': 'boolean',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(PluginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsAvailable: t.procedure
    .input(
      type({
        'search?': 'string',
        'pluginType?': 'number.integer',
        'currentPeerTubeEngine?': 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(PluginResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsInstall: t.procedure
    .input(
      type(
        type({ npmName: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' }),
      ).or(type({ path: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUpdate: t.procedure
    .input(
      type(
        type({ npmName: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' }),
      ).or(type({ path: 'string', 'currentPassword?': CurrentPasswordSchema, '+': 'reject' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1PluginsUninstall: t.procedure
    .input(
      type({ npmName: type('string').describe('name of the plugin/theme in its package.json') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmName: t.procedure
    .input(type({ npmName: 'string' }))
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1PluginsNpmNameSettings: t.procedure
    .input(type({ npmName: 'string', 'settings?': 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNamePublicSettings: t.procedure
    .input(type({ npmName: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PluginsNpmNameRegisteredSettings: t.procedure
    .input(type({ npmName: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetricsPlayback: t.procedure.input(PlaybackMetricCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1RunnersRegistrationTokensGenerate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1RunnersRegistrationTokensRegistrationTokenId: t.procedure
    .input(type({ registrationTokenId: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RunnersRegistrationTokens: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'createdAt'",
      }),
    )
    .output(
      type({ 'total?': 'number.integer', 'data?': type(RunnerRegistrationTokenSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersRegister: t.procedure
    .input(
      type({
        registrationToken: 'string',
        name: 'string',
        'description?': 'string',
        'version?': RunnerVersionSchema,
      }),
    )
    .output(type({ 'id?': type('number.integer').describe('Runner id'), 'runnerToken?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersUnregister: t.procedure.input(type({ runnerToken: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1RunnersRunnerId: t.procedure
    .input(type({ runnerId: 'number.integer', runnerToken: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Runners: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'createdAt'",
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(RunnerSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsRequest: t.procedure
    .input(
      type({
        runnerToken: 'string',
        'jobTypes?': type('string[]').describe('Filter jobs depending on their types'),
        'version?': RunnerVersionSchema,
      }),
    )
    .output(
      type({
        'availableJobs?': type(
          type({
            'uuid?': UUIDv4Schema,
            'type?': RunnerJobTypeSchema,
            'payload?': RunnerJobPayloadSchema,
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDAccept: t.procedure
    .input(type({ jobUUID: UUIDv4Schema, runnerToken: 'string' }))
    .output(type({ 'job?': type(RunnerJobSchema).and(type({ 'jobToken?': 'string' })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDAbort: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        runnerToken: 'string',
        jobToken: 'string',
        reason: type('string').describe('Why the runner aborts this job'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDUpdate: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        runnerToken: 'string',
        jobToken: 'string',
        'progress?': type('number.integer').describe(
          'Update job progression percentage (optional)',
        ),
        'payload?': type({
          'type?': "'add-chunk' | 'remove-chunk'",
          'masterPlaylistFile?': 'File',
          'resolutionPlaylistFile?': 'File',
          'resolutionPlaylistFilename?': 'string',
          'videoChunkFile?': 'File',
          'videoChunkFilename?': 'string',
        }).describe('Provide live transcoding chunks update'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDError: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        runnerToken: 'string',
        jobToken: 'string',
        message: type('string').describe('Why the runner failed to process this job'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDSuccess: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        runnerToken: 'string',
        jobToken: 'string',
        payload: type(
          type(
            type(type({ 'videoFile?': 'File' })).or(
              type({ 'videoFile?': 'File', 'resolutionPlaylistFile?': 'File' }),
            ),
          ).or(type({ 'videoFile?': 'File' })),
        ).or(type({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQualityAudio: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        runnerToken: 'string',
        jobToken: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDMaxQuality: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        runnerToken: 'string',
        jobToken: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDThumbnailsMaxQuality: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        runnerToken: 'string',
        jobToken: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDPreviewsMaxQuality: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        runnerToken: 'string',
        jobToken: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDFilesVideosVideoIdOrUUIDStudioTaskFilesFilename: t.procedure
    .input(
      type({
        jobUUID: UUIDv4Schema,
        videoIdOrUUID: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        filename: 'string',
        runnerToken: 'string',
        jobToken: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1RunnersJobsJobUUIDCancel: t.procedure
    .input(type({ jobUUID: UUIDv4Schema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RunnersJobsJobUUID: t.procedure.input(type({ jobUUID: UUIDv4Schema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1RunnersJobs: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': "'updatedAt' | 'createdAt' | 'priority' | 'state' | 'progress'",
        'search?': 'string',
        'stateOneOf?': type(RunnerJobStateSchema).array(),
        'typeOneOf?': type(RunnerJobTypeSchema).array(),
      }),
    )
    .output(type({ 'total?': 'number.integer', 'data?': type(RunnerJobAdminSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsPoliciesAccountsAccountNameComments: t.procedure
    .input(type({ accountName: 'string' }))
    .output(CommentAutoTagPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutomaticTagsPoliciesAccountsAccountNameComments: t.procedure
    .input(
      type({
        accountName: 'string',
        'review?': type('string[]').describe(
          'Auto tags that automatically set the comment in review state',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsAccountsAccountNameAvailable: t.procedure
    .input(type({ accountName: 'string' }))
    .output(AutomaticTagAvailableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsServerAvailable: t.procedure
    .output(AutomaticTagAvailableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AutomaticTagsPoliciesServerVideos: t.procedure
    .output(VideoAutoTagPoliciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AutomaticTagsPoliciesServerVideos: t.procedure
    .input(
      type({
        'autoBlock?': type('string[]').describe(
          'Auto tags that will automatically block videos matching these tags',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsAccountsAccountNameLists: t.procedure
    .input(type({ accountName: 'string' }))
    .output(type({ 'total?': 'number.integer', 'data?': type(WatchedWordsListsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsAccountsAccountNameLists: t.procedure
    .input(type({ accountName: 'string', 'listName?': 'string', 'words?': 'string[]' }))
    .output(type({ 'watchedWordsList?': type({ 'id?': 'number.integer' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WatchedWordsAccountsAccountNameListsListId: t.procedure
    .input(
      type({
        accountName: 'string',
        listId: 'string',
        'listName?': 'string',
        'words?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsAccountsAccountNameListsListId: t.procedure
    .input(type({ accountName: 'string', listId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsServerLists: t.procedure
    .output(type({ 'total?': 'number.integer', 'data?': type(WatchedWordsListsSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsServerLists: t.procedure
    .input(type({ 'listName?': 'string', 'words?': 'string[]' }))
    .output(type({ 'watchedWordsList?': type({ 'id?': 'number.integer' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1WatchedWordsServerListsListId: t.procedure
    .input(type({ listId: 'string', 'listName?': 'string', 'words?': 'string[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsServerListsListId: t.procedure
    .input(type({ listId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsAccountsAccountNameSubscriptions: t.procedure
    .input(
      type({
        accountName: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({ 'total?': 'number.integer', 'data?': type(WatchedWordsSubscriptionSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsAccountsAccountNameSubscriptions: t.procedure
    .input(type({ accountName: 'string', url: 'string.url' }))
    .output(WatchedWordsSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsAccountsAccountNameSubscriptionsId: t.procedure
    .input(type({ accountName: 'string', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchedWordsServerSubscriptions: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'search?': 'string',
      }),
    )
    .output(
      type({ 'total?': 'number.integer', 'data?': type(WatchedWordsSubscriptionSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1WatchedWordsServerSubscriptions: t.procedure
    .input(type({ url: 'string.url' }))
    .output(WatchedWordsSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1WatchedWordsServerSubscriptionsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientConfigUpdateLanguage: t.procedure
    .input(type({ language: type('string | null').describe('Language code to set') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ClientConfigUpdateInterfaceLanguage: t.procedure
    .input(
      type({
        language: type('string | null').describe(
          'Language code to set, or `null` to clear the preference',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleCollaborators: t.procedure
    .input(type({ channelHandle: 'string' }))
    .output(
      type({ 'total?': 'number.integer', 'data?': type(VideoChannelCollaboratorSchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsInvite: t.procedure
    .input(
      type({
        channelHandle: 'string',
        'accountHandle?': type('string').describe('Local user username to invite'),
      }),
    )
    .output(type({ 'collaborator?': VideoChannelCollaboratorSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdAccept: t.procedure
    .input(type({ channelHandle: 'string', collaboratorId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorIdReject: t.procedure
    .input(type({ channelHandle: 'string', collaboratorId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleCollaboratorsCollaboratorId: t.procedure
    .input(type({ channelHandle: 'string', collaboratorId: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
