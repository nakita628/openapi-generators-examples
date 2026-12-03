import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AbuseMessageSchema,
  AbuseSchema,
  AbuseStateSetSchema,
  AccountSchema,
  ActorImageSchema,
  AddUserResponseSchema,
  AddUserSchema,
  BlockStatusSchema,
  CommentThreadPostResponseSchema,
  CommentThreadResponseSchema,
  CustomHomepageSchema,
  FollowSchema,
  GetMeVideoRatingSchema,
  IdSchema,
  JobSchema,
  LiveVideoLatencyModeSchema,
  LiveVideoResponseSchema,
  LiveVideoSessionResponseSchema,
  NotificationListResponseSchema,
  NotificationSettingValueSchema,
  OAuthClientSchema,
  PasswordSchema,
  PlaybackMetricCreateSchema,
  PluginResponseSchema,
  PluginSchema,
  PredefinedAbuseReasonsSchema,
  RegisterUserSchema,
  RequestTwoFactorResponseSchema,
  SendClientLogSchema,
  ServerConfigAboutSchema,
  ServerConfigCustomSchema,
  ServerConfigSchema,
  ServerStatsSchema,
  ShortUUIDSchema,
  UUIDv4Schema,
  UpdateMeSchema,
  UserAdminFlagsSchema,
  UserRegistrationRequestSchema,
  UserRegistrationSchema,
  UserRoleSchema,
  UserSchema,
  UserWithStatsSchema,
  VideoBlacklistSchema,
  VideoCaptionSchema,
  VideoCategorySetSchema,
  VideoChannelCreateSchema,
  VideoChannelListSchema,
  VideoChannelSchema,
  VideoChannelSyncCreateSchema,
  VideoChannelSyncListSchema,
  VideoChannelSyncSchema,
  VideoChannelUpdateSchema,
  VideoCommentThreadTreeSchema,
  VideoDetailsSchema,
  VideoImportsListSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoListResponseSchema,
  VideoPlaylistSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
  VideoRatingSchema,
  VideoRedundancySchema,
  VideoSourceSchema,
  VideoStatsOverallSchema,
  VideoStatsRetentionSchema,
  VideoStatsTimeserieSchema,
  VideoTokenResponseSchema,
  VideoUploadRequestResumableSchema,
  VideoUploadResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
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
    .output(type({ 'data?': type(AbuseSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Abuses: t.procedure
    .input(
      type({
        'account?': type({ 'id?': type('number.integer').describe('Account id to report') }),
        'comment?': type({ 'id?': IdSchema.describe('Comment id to report') }),
        'predefinedReasons?': PredefinedAbuseReasonsSchema,
        reason: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Reason why the user reports this video'),
        'video?': type({
          'endAt?': type('number.integer >= 0').describe(
            'Timestamp in the video that marks the ending of the report',
          ),
          'id?': type('unknown').describe('Video id to report'),
          'startAt?': type('number.integer >= 0').describe(
            'Timestamp in the video that marks the beginning of the report',
          ),
        }),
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
        'moderationComment?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
          .describe('Update the report comment visible only to the moderation team'),
        'state?': AbuseStateSetSchema,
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
    .output(type({ 'data?': type(AbuseMessageSchema).array(), 'total?': 'number.integer' }))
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
  getApiV1Accounts: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(type(AccountSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsName: t.procedure
    .input(type({ name: 'string' }))
    .output(AccountSchema)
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
    .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }))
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
  getApiV1AccountsNameVideoChannelSyncs: t.procedure
    .input(
      type({
        name: 'string',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(VideoChannelSyncListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideoChannels: t.procedure
    .input(
      type({
        name: 'string',
        'withStats?': 'boolean',
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(VideoChannelListSchema)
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
      }),
    )
    .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsNameVideos: t.procedure
    .input(
      type({
        name: 'string',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'isLive?': 'boolean',
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'nsfw?': "'true' | 'false'",
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8',
        'privacyOneOf?': VideoPrivacySetSchema,
        'hasHLSFiles?': 'boolean',
        'hasWebtorrentFiles?': 'boolean',
        'skipCount?': "'true' | 'false'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BlocklistStatus: t.procedure
    .input(type({ 'accounts?': 'string[]', 'hosts?': 'string[]' }))
    .output(BlockStatusSchema)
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
  postApiV1JobsPause: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1JobsResume: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1JobsState: t.procedure
    .input(
      type({
        state: "'' | 'active' | 'completed' | 'failed' | 'waiting' | 'delayed'",
        'jobType?':
          "'activitypub-follow' | 'activitypub-http-broadcast' | 'activitypub-http-fetcher' | 'activitypub-http-unicast' | 'email' | 'video-transcoding' | 'video-file-import' | 'video-import' | 'videos-views-stats' | 'activitypub-refresher' | 'video-redundancy' | 'video-live-ending' | 'video-channel-import'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(
      type({
        'data?': type(type(JobSchema).array()).and(type('unknown[] <= 100')),
        'total?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1MetricsPlayback: t.procedure.input(PlaybackMetricCreateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1OauthClientsLocal: t.procedure.output(OAuthClientSchema).query(() => {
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
      type(type({ npmName: 'string', '+': 'reject' })).or(type({ path: 'string', '+': 'reject' })),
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
  postApiV1PluginsUpdate: t.procedure
    .input(
      type(type({ npmName: 'string', '+': 'reject' })).or(type({ path: 'string', '+': 'reject' })),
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
  putApiV1PluginsNpmNameSettings: t.procedure
    .input(type({ npmName: 'string', 'settings?': 'unknown' }))
    .mutation(() => {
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
      }),
    )
    .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SearchVideos: t.procedure
    .input(
      type({
        search: 'string',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'isLive?': 'boolean',
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'nsfw?': "'true' | 'false'",
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8',
        'privacyOneOf?': VideoPrivacySetSchema,
        'uuids?': 'unknown',
        'hasHLSFiles?': 'boolean',
        'hasWebtorrentFiles?': 'boolean',
        'skipCount?': "'true' | 'false'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'searchTarget?': "'local' | 'search-index'",
        'sort?':
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-match'",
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
  getApiV1ServerAuditLogs: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ServerBlocklistAccounts: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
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
      }),
    )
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
    .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ServerFollowersNameWithHost: t.procedure
    .input(type({ nameWithHost: 'string.email' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersNameWithHostAccept: t.procedure
    .input(type({ nameWithHost: 'string.email' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowersNameWithHostReject: t.procedure
    .input(type({ nameWithHost: 'string.email' }))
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
    .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ServerFollowing: t.procedure
    .input(
      type({
        'handles?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'hosts?': type(
          type(
            /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
          ),
        )
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  getApiV1ServerLogs: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ServerLogsClient: t.procedure.input(SendClientLogSchema).mutation(() => {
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
  getApiV1ServerStats: t.procedure.output(ServerStatsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Users: t.procedure
    .input(
      type({
        'search?': 'string',
        'blocked?': 'boolean',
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
  postApiV1UsersAskSendVerifyEmail: t.procedure
    .input(type({ email: type('string').describe('User email') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.output(type(UserSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1UsersMe: t.procedure.input(UpdateMeSchema).mutation(() => {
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
    .output(type({ 'data?': type(AbuseSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersMeAvatar: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersMeAvatarPick: t.procedure
    .output(type({ 'avatars?': type(ActorImageSchema).array() }))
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
  postApiV1UsersMeHistoryVideosRemove: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1UsersMeHistoryVideosVideoId: t.procedure
    .input(type({ videoId: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersMeNotificationSettings: t.procedure
    .input(
      type({
        'abuseAsModerator?': NotificationSettingValueSchema,
        'autoInstanceFollowing?': NotificationSettingValueSchema,
        'blacklistOnMyVideo?': NotificationSettingValueSchema,
        'commentMention?': NotificationSettingValueSchema,
        'myVideoImportFinished?': NotificationSettingValueSchema,
        'myVideoPublished?': NotificationSettingValueSchema,
        'newCommentOnMyVideo?': NotificationSettingValueSchema,
        'newFollow?': NotificationSettingValueSchema,
        'newInstanceFollower?': NotificationSettingValueSchema,
        'newUserRegistration?': NotificationSettingValueSchema,
        'newVideoFromSubscription?': NotificationSettingValueSchema,
        'videoAutoBlacklistAsModerator?': NotificationSettingValueSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeNotifications: t.procedure
    .input(
      type({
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
  getApiV1UsersMeSubscriptions: t.procedure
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
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'isLive?': 'boolean',
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'nsfw?': "'true' | 'false'",
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8',
        'privacyOneOf?': VideoPrivacySetSchema,
        'hasHLSFiles?': 'boolean',
        'hasWebtorrentFiles?': 'boolean',
        'skipCount?': "'true' | 'false'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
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
  getApiV1UsersMeVideoPlaylistsVideosExist: t.procedure
    .input(type({ videoIds: 'unknown[]' }))
    .output(
      type({
        'videoId?': type(
          type({
            'playlistElementId?': 'number.integer',
            'playlistId?': 'number.integer',
            'startTimestamp?': 'number.integer',
            'stopTimestamp?': 'number.integer',
          }),
        ).array(),
      }),
    )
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
  getApiV1UsersMeVideos: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosImports: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'targetUrl?': 'string',
        'videoChannelSyncId?': 'number',
        'search?': 'string',
      }),
    )
    .output(VideoImportsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMeVideosVideoIdRating: t.procedure
    .input(type({ videoId: 'unknown' }))
    .output(GetMeVideoRatingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegister: t.procedure.input(RegisterUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersRegistrations: t.procedure
    .input(
      type({
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'search?': 'string',
        'sort?': "'-createdAt' | 'createdAt' | 'state' | '-state'",
      }),
    )
    .output(type({ 'data?': type(UserRegistrationSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsAskSendVerifyEmail: t.procedure
    .input(type({ email: type('string').describe('Registration email') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRegistrationsRequest: t.procedure
    .input(UserRegistrationRequestSchema)
    .output(UserRegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersRegistrationsRegistrationId: t.procedure
    .input(type({ registrationId: IdSchema }))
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
  postApiV1UsersRegistrationsRegistrationIdVerifyEmail: t.procedure
    .input(type({ registrationId: IdSchema, verificationString: 'string.url' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersRevokeToken: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersToken: t.procedure
    .output(
      type({
        'access_token?': type('string').describe('valid for 1 day'),
        'expires_in?': 'number.integer >= 0',
        'refresh_token?': type('string').describe('valid for 2 weeks'),
        'refresh_token_expires_in?': 'number.integer >= 0',
        'token_type?': 'string',
      }),
    )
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
        'adminFlags?': UserAdminFlagsSchema,
        'email?': type('unknown').describe('The updated email of the user'),
        'emailVerified?': type('boolean').describe('Set the email as verified'),
        'password?': PasswordSchema,
        'pluginAuth?': type('string | null').describe(
          'The auth plugin to use to authenticate the user',
        ),
        'role?': UserRoleSchema,
        'videoQuota?': type('number.integer').describe(
          'The updated video quota of the user in bytes',
        ),
        'videoQuotaDaily?': type('number.integer').describe(
          'The updated daily video quota of the user in bytes',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1UsersIdTwoFactorConfirmRequest: t.procedure
    .input(
      type({
        id: IdSchema,
        otpToken: type('string').describe('OTP token generated by the app'),
        requestToken: type('string').describe('Token to identify the two factor request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersIdTwoFactorDisable: t.procedure
    .input(
      type({
        id: IdSchema,
        'currentPassword?': type('string').describe('Password of the currently authenticated user'),
      }),
    )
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
  postApiV1UsersIdVerifyEmail: t.procedure
    .input(type({ id: IdSchema, 'isPendingEmail?': 'boolean', verificationString: 'string.url' }))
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
  deleteApiV1VideoChannelsChannelHandleAvatar: t.procedure
    .input(type({ channelHandle: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoChannelsChannelHandleAvatarPick: t.procedure
    .input(type({ channelHandle: 'string' }))
    .output(type({ 'avatars?': type(ActorImageSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideoChannelsChannelHandleBanner: t.procedure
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
    .output(type({ 'data?': type(FollowSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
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
    .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoChannelsChannelHandleVideos: t.procedure
    .input(
      type({
        channelHandle: 'string',
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'isLive?': 'boolean',
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'nsfw?': "'true' | 'false'",
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8',
        'privacyOneOf?': VideoPrivacySetSchema,
        'hasHLSFiles?': 'boolean',
        'hasWebtorrentFiles?': 'boolean',
        'skipCount?': "'true' | 'false'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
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
    .output(type({ 'data?': type(VideoPlaylistSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylists: t.procedure
    .output(
      type({
        'videoPlaylist?': type({ 'id?': IdSchema, 'shortUUID?': 'unknown', 'uuid?': UUIDv4Schema }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideoPlaylistsPrivacies: t.procedure.output(type('string[]')).query(() => {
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
    .output(VideoListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideoPlaylistsPlaylistIdVideos: t.procedure
    .input(
      type({
        playlistId: IdSchema,
        'startTimestamp?': type('number.integer').describe(
          'Start the video at this specific timestamp',
        ),
        'stopTimestamp?': type('number.integer').describe(
          'Stop the video at this specific timestamp',
        ),
        videoId: type('unknown | unknown').describe('Video to add in the playlist'),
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
        insertAfterPosition: type('number.integer >= 0').describe(
          'New position for the block to reorder, to add the block before the first element',
        ),
        'reorderLength?': type('number.integer >= 1').describe(
          'How many element from `startPosition` to reorder',
        ),
        startPosition: type('number.integer >= 1').describe(
          'Start position of the element to reorder',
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
  getApiV1Videos: t.procedure
    .input(
      type({
        'categoryOneOf?': type(VideoCategorySetSchema).or(type(VideoCategorySetSchema).array()),
        'isLive?': 'boolean',
        'tagsOneOf?': type('string').or(type('string[]').and(type('unknown[] <= 5'))),
        'tagsAllOf?': 'string | string[]',
        'licenceOneOf?': type(VideoLicenceSetSchema).or(type(VideoLicenceSetSchema).array()),
        'languageOneOf?': type(VideoLanguageSetSchema).or(type(VideoLanguageSetSchema).array()),
        'nsfw?': "'true' | 'false'",
        'isLocal?': 'boolean',
        'include?': '0 | 1 | 2 | 4 | 8',
        'privacyOneOf?': VideoPrivacySetSchema,
        'hasHLSFiles?': 'boolean',
        'hasWebtorrentFiles?': 'boolean',
        'skipCount?': "'true' | 'false'",
        'start?': 'number.integer >= 0',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'sort?': type(
          "'name' | '-duration' | '-createdAt' | '-publishedAt' | '-views' | '-likes' | '-trending' | '-hot' | '-best'",
        ).describe(
          'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
        ),
      }),
    )
    .output(VideoListResponseSchema)
    .query(() => {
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
    .output(type({ 'data?': type(VideoBlacklistSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosCategories: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImports: t.procedure.output(VideoUploadResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1VideosImportsId: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosImportsIdCancel: t.procedure.input(type({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLanguages: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1VideosLicences: t.procedure.output(type('string[]')).query(() => {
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
        'latencyMode?': LiveVideoLatencyModeSchema.describe(
          'User can select live latency mode if enabled by the instance',
        ),
        'permanentLive?': type('boolean').describe(
          'User can stream multiple times in a permanent live',
        ),
        'saveReplay?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosLiveIdSessions: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(
      type({ 'data?': type(LiveVideoSessionResponseSchema).array(), 'total?': 'number.integer' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosOwnership: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1VideosOwnershipIdAccept: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosOwnershipIdRefuse: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosPrivacies: t.procedure.output(type('string[]')).query(() => {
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
  postApiV1VideosIdBlacklist: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdBlacklist: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdCaptions: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(type({ 'data?': type(VideoCaptionSchema).array(), 'total?': 'number.integer' }))
    .query(() => {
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
      }),
    )
    .output(VideoCommentThreadTreeSchema)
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
  getApiV1VideosIdDescription: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(
      type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          ),
      ).or('null'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdGiveOwnership: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdHls: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1VideosIdLiveSession: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(LiveVideoSessionResponseSchema)
    .query(() => {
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
  postApiV1VideosIdSource: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoSourceSchema)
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
  postApiV1VideosIdStudioEdit: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdToken: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .output(VideoTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1VideosIdTranscoding: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        transcodingType: "'hls' | 'webtorrent'",
      }),
    )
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1VideosIdWatching: t.procedure
    .input(
      type({
        id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema),
        currentTime: type('number.integer').describe('timestamp within the video, in seconds'),
        'viewEvent?': type("'seek'").describe(
          'Event since last viewing call:\n * `seek` - If the user seeked the video\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1VideosIdWebtorrent: t.procedure
    .input(type({ id: type(type(IdSchema).or(UUIDv4Schema)).or(ShortUUIDSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
