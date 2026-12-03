import { t, type UnwrapSchema } from 'elysia'
import {
  AbuseSchema,
  AbuseMessageSchema,
  AbuseStateSetSchema,
  AccountSchema,
  ActorImageSchema,
  FollowSchema,
  JobSchema,
  LiveVideoSessionResponseSchema,
  NotificationSettingValueSchema,
  OAuthTokenPasswordSchema,
  OAuthTokenRefreshTokenSchema,
  PredefinedAbuseReasonsSchema,
  RequestTwoFactorResponseSchema,
  UUIDv4Schema,
  UserSchema,
  UserRegistrationSchema,
  UserWithStatsSchema,
  VideoBlacklistSchema,
  VideoCaptionSchema,
  VideoChannelSyncSchema,
  VideoPlaylistSchema,
  VideoRatingSchema,
  VideoRedundancySchema,
  VideoScheduledUpdateSchema,
  VideoUploadRequestCommonSchema,
  IdSchema,
} from '../../components/schemas'

export const ApiModel = {
  getAbusesQuery: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    predefinedReason: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'violentOrAbusive',
            'hatefulOrAbusive',
            'spamOrMisleading',
            'privacy',
            'rights',
            'serverRules',
            'thumbnails',
            'captions',
          ],
          { default: undefined },
        ),
        { maxItems: 8, description: 'Reason categories that help triage reports' },
      ),
    ),
    search: t.Optional(t.String()),
    state: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    searchReporter: t.Optional(t.String()),
    searchReportee: t.Optional(t.String()),
    searchVideo: t.Optional(t.String()),
    searchVideoChannel: t.Optional(t.String()),
    videoIs: t.Optional(t.UnionEnum(['deleted', 'blacklisted'], { default: undefined })),
    filter: t.Optional(t.UnionEnum(['video', 'comment', 'account'], { default: undefined })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.UnionEnum(['-id', '-createdAt', '-state'], { default: undefined })),
  }),
  getAbusesResponse200: t.Object({
    data: t.Optional(t.Array(AbuseSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  postApiV1AbusesBody: t.Object({
    account: t.Optional(
      t.Object({
        id: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Account id to report' }),
        ),
      }),
    ),
    comment: t.Optional(t.Object({ id: t.Optional(IdSchema) })),
    predefinedReasons: t.Optional(PredefinedAbuseReasonsSchema),
    reason: t.String({
      minLength: 2,
      maxLength: 3000,
      description: 'Reason why the user reports this video',
    }),
    video: t.Optional(
      t.Object({
        endAt: t.Optional(
          t.Integer({
            format: 'seconds',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'Timestamp in the video that marks the ending of the report',
          }),
        ),
        id: t.Optional(t.Unknown()),
        startAt: t.Optional(
          t.Integer({
            format: 'seconds',
            minimum: 0,
            maximum: 9007199254740991,
            description: 'Timestamp in the video that marks the beginning of the report',
          }),
        ),
      }),
    ),
  }),
  postApiV1AbusesResponse200: t.Object({
    abuse: t.Optional(t.Object({ id: t.Optional(IdSchema) })),
  }),
  putApiV1AbusesByAbuseIdParams: t.Object({
    abuseId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  putApiV1AbusesByAbuseIdBody: t.Object({
    moderationComment: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 3000,
        description: 'Update the report comment visible only to the moderation team',
      }),
    ),
    state: t.Optional(AbuseStateSetSchema),
  }),
  deleteApiV1AbusesByAbuseIdParams: t.Object({
    abuseId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getApiV1AbusesByAbuseIdMessagesParams: t.Object({
    abuseId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getApiV1AbusesByAbuseIdMessagesResponse200: t.Object({
    data: t.Optional(t.Array(AbuseMessageSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  postApiV1AbusesByAbuseIdMessagesParams: t.Object({
    abuseId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  postApiV1AbusesByAbuseIdMessagesBody: t.Object({
    message: t.String({ minLength: 2, maxLength: 3000, description: 'Message to send' }),
  }),
  deleteApiV1AbusesByAbuseIdMessagesByAbuseMessageIdParams: t.Object({
    abuseId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
    abuseMessageId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getAccountsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  getAccountsResponse200: t.Array(AccountSchema),
  getAccountParams: t.Object({
    name: t.String({ example: 'chocobozzz | chocobozzz@example.org' }),
  }),
  getAccountFollowersParams: t.Object({
    name: t.String({ example: 'chocobozzz | chocobozzz@example.org' }),
  }),
  getAccountFollowersQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.Literal('createdAt')),
    search: t.Optional(t.String()),
  }),
  getAccountFollowersResponse200: t.Object({
    data: t.Optional(t.Array(FollowSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getApiV1AccountsByNameRatingsParams: t.Object({
    name: t.String({ example: 'chocobozzz | chocobozzz@example.org' }),
  }),
  getApiV1AccountsByNameRatingsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
    rating: t.Optional(t.UnionEnum(['like', 'dislike'], { default: undefined })),
  }),
  getApiV1AccountsByNameRatingsResponse200: t.Array(VideoRatingSchema),
  getApiV1AccountsByNameVideoChannelSyncsParams: t.Object({
    name: t.String({ example: 'chocobozzz | chocobozzz@example.org' }),
  }),
  getApiV1AccountsByNameVideoChannelSyncsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  getApiV1AccountsByNameVideoChannelsParams: t.Object({
    name: t.String({ example: 'chocobozzz | chocobozzz@example.org' }),
  }),
  getApiV1AccountsByNameVideoChannelsQuery: t.Object({
    withStats: t.Optional(t.Boolean()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  getApiV1AccountsByNameVideoPlaylistsParams: t.Object({
    name: t.String({ example: 'chocobozzz | chocobozzz@example.org' }),
  }),
  getApiV1AccountsByNameVideoPlaylistsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
    search: t.Optional(t.String()),
    playlistType: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([1, 2], {
              description: 'The video playlist type (Regular = `1`, Watch Later = `2`)',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiV1AccountsByNameVideoPlaylistsResponse200: t.Object({
    data: t.Optional(t.Array(VideoPlaylistSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getAccountVideosParams: t.Object({
    name: t.String({ example: 'chocobozzz | chocobozzz@example.org' }),
  }),
  getAccountVideosQuery: t.Object({
    categoryOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 15,
          description:
            'category id of the video (see [/videos/categories](#operation/getCategories))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 15,
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
          }),
        ),
      ]),
    ),
    isLive: t.Optional(t.Boolean()),
    tagsOneOf: t.Optional(t.Union([t.String(), t.Array(t.String(), { maxItems: 5 })])),
    tagsAllOf: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    licenceOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
          }),
        ),
      ]),
    ),
    languageOneOf: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            'language id of the video (see [/videos/languages](#operation/getLanguages))',
        }),
        t.Array(
          t.String({
            example: 'en',
            description:
              'language id of the video (see [/videos/languages](#operation/getLanguages))',
          }),
        ),
      ]),
    ),
    nsfw: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    isLocal: t.Optional(t.Boolean()),
    include: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('8'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 8], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebtorrentFiles: t.Optional(t.Boolean()),
    skipCount: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-trending',
          '-hot',
          '-best',
        ],
        {
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          default: undefined,
        },
      ),
    ),
  }),
  getApiV1BlocklistStatusQuery: t.Object({
    accounts: t.Optional(t.Array(t.String())),
    hosts: t.Optional(t.Array(t.String())),
  }),
  putApiV1CustomPagesHomepageInstanceBody: t.Object({
    content: t.Optional(
      t.String({ description: 'content of the homepage, that will be injected in the client' }),
    ),
  }),
  getJobsParams: t.Object({
    state: t.UnionEnum(['', 'active', 'completed', 'failed', 'waiting', 'delayed'], {
      default: undefined,
    }),
  }),
  getJobsQuery: t.Object({
    jobType: t.Optional(
      t.UnionEnum(
        [
          'activitypub-follow',
          'activitypub-http-broadcast',
          'activitypub-http-fetcher',
          'activitypub-http-unicast',
          'email',
          'video-transcoding',
          'video-file-import',
          'video-import',
          'videos-views-stats',
          'activitypub-refresher',
          'video-redundancy',
          'video-live-ending',
          'video-channel-import',
        ],
        { default: undefined },
      ),
    ),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  getJobsResponse200: t.Object({
    data: t.Optional(t.Array(JobSchema, { maxItems: 100 })),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getPluginsQuery: t.Object({
    pluginType: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    uninstalled: t.Optional(t.Boolean()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  getAvailablePluginsQuery: t.Object({
    search: t.Optional(t.String()),
    pluginType: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    currentPeerTubeEngine: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  addPluginBody: t.Union([
    t.Object(
      { npmName: t.String({ example: 'peertube-plugin-auth-ldap' }) },
      { additionalProperties: false },
    ),
    t.Object({ path: t.String() }, { additionalProperties: false }),
  ]),
  uninstallPluginBody: t.Object({
    npmName: t.String({
      example: 'peertube-plugin-auth-ldap',
      description: 'name of the plugin/theme in its package.json',
    }),
  }),
  updatePluginBody: t.Union([
    t.Object(
      { npmName: t.String({ example: 'peertube-plugin-auth-ldap' }) },
      { additionalProperties: false },
    ),
    t.Object({ path: t.String() }, { additionalProperties: false }),
  ]),
  getPluginParams: t.Object({ npmName: t.String({ example: 'peertube-plugin-auth-ldap' }) }),
  getApiV1PluginsByNpmNamePublicSettingsParams: t.Object({
    npmName: t.String({ example: 'peertube-plugin-auth-ldap' }),
  }),
  getApiV1PluginsByNpmNamePublicSettingsResponse200: t.Object({}),
  getApiV1PluginsByNpmNameRegisteredSettingsParams: t.Object({
    npmName: t.String({ example: 'peertube-plugin-auth-ldap' }),
  }),
  getApiV1PluginsByNpmNameRegisteredSettingsResponse200: t.Object({}),
  putApiV1PluginsByNpmNameSettingsParams: t.Object({
    npmName: t.String({ example: 'peertube-plugin-auth-ldap' }),
  }),
  putApiV1PluginsByNpmNameSettingsBody: t.Object({ settings: t.Optional(t.Object({})) }),
  searchChannelsQuery: t.Object({
    search: t.String(),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    searchTarget: t.Optional(t.UnionEnum(['local', 'search-index'], { default: undefined })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  searchPlaylistsQuery: t.Object({
    search: t.String(),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    searchTarget: t.Optional(t.UnionEnum(['local', 'search-index'], { default: undefined })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  searchPlaylistsResponse200: t.Object({
    data: t.Optional(t.Array(VideoPlaylistSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  searchVideosQuery: t.Object({
    search: t.String(),
    categoryOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 15,
          description:
            'category id of the video (see [/videos/categories](#operation/getCategories))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 15,
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
          }),
        ),
      ]),
    ),
    isLive: t.Optional(t.Boolean()),
    tagsOneOf: t.Optional(t.Union([t.String(), t.Array(t.String(), { maxItems: 5 })])),
    tagsAllOf: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    licenceOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
          }),
        ),
      ]),
    ),
    languageOneOf: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            'language id of the video (see [/videos/languages](#operation/getLanguages))',
        }),
        t.Array(
          t.String({
            example: 'en',
            description:
              'language id of the video (see [/videos/languages](#operation/getLanguages))',
          }),
        ),
      ]),
    ),
    nsfw: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    isLocal: t.Optional(t.Boolean()),
    include: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('8'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 8], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    uuids: t.Optional(t.Array(t.String())),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebtorrentFiles: t.Optional(t.Boolean()),
    skipCount: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    searchTarget: t.Optional(t.UnionEnum(['local', 'search-index'], { default: undefined })),
    sort: t.Optional(
      t.UnionEnum(
        ['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match'],
        { default: undefined },
      ),
    ),
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
    originallyPublishedStartDate: t.Optional(t.Date()),
    originallyPublishedEndDate: t.Optional(t.Date()),
    durationMin: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    durationMax: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getInstanceAuditLogsResponse200: t.Array(t.String()),
  getApiV1ServerBlocklistAccountsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  postApiV1ServerBlocklistAccountsBody: t.Object({
    accountName: t.String({
      example: 'chocobozzz@example.org',
      description: 'account to block, in the form `username@domain`',
    }),
  }),
  deleteApiV1ServerBlocklistAccountsByAccountNameParams: t.Object({ accountName: t.String() }),
  getApiV1ServerBlocklistServersQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  postApiV1ServerBlocklistServersBody: t.Object({
    host: t.String({ format: 'hostname', description: 'server domain to block' }),
  }),
  deleteApiV1ServerBlocklistServersByHostParams: t.Object({
    host: t.String({ format: 'hostname' }),
  }),
  getApiV1ServerFollowersQuery: t.Object({
    state: t.Optional(t.UnionEnum(['pending', 'accepted'], { default: undefined })),
    actorType: t.Optional(
      t.UnionEnum(['Person', 'Application', 'Group', 'Service', 'Organization'], {
        default: undefined,
      }),
    ),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  getApiV1ServerFollowersResponse200: t.Object({
    data: t.Optional(t.Array(FollowSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  deleteApiV1ServerFollowersByNameWithHostParams: t.Object({
    nameWithHost: t.String({ format: 'email' }),
  }),
  postApiV1ServerFollowersByNameWithHostAcceptParams: t.Object({
    nameWithHost: t.String({ format: 'email' }),
  }),
  postApiV1ServerFollowersByNameWithHostRejectParams: t.Object({
    nameWithHost: t.String({ format: 'email' }),
  }),
  getApiV1ServerFollowingQuery: t.Object({
    state: t.Optional(t.UnionEnum(['pending', 'accepted'], { default: undefined })),
    actorType: t.Optional(
      t.UnionEnum(['Person', 'Application', 'Group', 'Service', 'Organization'], {
        default: undefined,
      }),
    ),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  getApiV1ServerFollowingResponse200: t.Object({
    data: t.Optional(t.Array(FollowSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  postApiV1ServerFollowingBody: t.Object({
    handles: t.Optional(t.Array(t.String(), { uniqueItems: true })),
    hosts: t.Optional(t.Array(t.String({ format: 'hostname' }), { uniqueItems: true })),
  }),
  deleteApiV1ServerFollowingByHostOrHandleParams: t.Object({ hostOrHandle: t.String() }),
  getInstanceLogsResponse200: t.Array(t.String()),
  getMirroredVideosQuery: t.Object({
    target: t.UnionEnum(['my-videos', 'remote-videos'], { default: undefined }),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.Literal('name')),
  }),
  getMirroredVideosResponse200: t.Array(VideoRedundancySchema),
  putMirroredVideoBody: t.Object({ videoId: t.Unknown() }),
  delMirroredVideoParams: t.Object({ redundancyId: t.String() }),
  putApiV1ServerRedundancyByHostParams: t.Object({ host: t.String({ format: 'hostname' }) }),
  putApiV1ServerRedundancyByHostBody: t.Object({
    redundancyAllowed: t.Boolean({ description: "allow mirroring of the host's local videos" }),
  }),
  getUsersQuery: t.Object({
    search: t.Optional(t.String()),
    blocked: t.Optional(t.Boolean()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.UnionEnum(['-id', '-username', '-createdAt'], { default: undefined })),
  }),
  getUsersResponse200: t.Array(UserSchema),
  resendEmailToVerifyUserBody: t.Object({ email: t.String({ description: 'User email' }) }),
  getUserInfoResponse200: t.Array(UserSchema),
  getMyAbusesQuery: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    state: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              description: 'The abuse state (Pending = `1`, Rejected = `2`, Accepted = `3`)',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['-id', '-createdAt', '-state'], { default: undefined })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
  }),
  getMyAbusesResponse200: t.Object({
    data: t.Optional(t.Array(AbuseSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  postApiV1UsersMeAvatarPickBody: t.Form({
    avatarfile: t.Optional(t.File({ description: 'The file to upload' })),
  }),
  postApiV1UsersMeAvatarPickResponse200: t.Object({
    avatars: t.Optional(t.Array(ActorImageSchema)),
  }),
  getApiV1UsersMeHistoryVideosQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    search: t.Optional(t.String()),
  }),
  postApiV1UsersMeHistoryVideosRemoveBody: t.Form({
    beforeDate: t.Optional(t.Date({ description: 'history before this date will be deleted' })),
  }),
  deleteApiV1UsersMeHistoryVideosByVideoIdParams: t.Object({ videoId: t.Unknown() }),
  putApiV1UsersMeNotificationSettingsBody: t.Object({
    abuseAsModerator: t.Optional(NotificationSettingValueSchema),
    autoInstanceFollowing: t.Optional(NotificationSettingValueSchema),
    blacklistOnMyVideo: t.Optional(NotificationSettingValueSchema),
    commentMention: t.Optional(NotificationSettingValueSchema),
    myVideoImportFinished: t.Optional(NotificationSettingValueSchema),
    myVideoPublished: t.Optional(NotificationSettingValueSchema),
    newCommentOnMyVideo: t.Optional(NotificationSettingValueSchema),
    newFollow: t.Optional(NotificationSettingValueSchema),
    newInstanceFollower: t.Optional(NotificationSettingValueSchema),
    newUserRegistration: t.Optional(NotificationSettingValueSchema),
    newVideoFromSubscription: t.Optional(NotificationSettingValueSchema),
    videoAutoBlacklistAsModerator: t.Optional(NotificationSettingValueSchema),
  }),
  getApiV1UsersMeNotificationsQuery: t.Object({
    unread: t.Optional(t.Boolean()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  postApiV1UsersMeNotificationsReadBody: t.Object({
    ids: t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'ids of the notifications to mark as read',
    }),
  }),
  getApiV1UsersMeSubscriptionsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  postApiV1UsersMeSubscriptionsBody: t.Object({
    uri: t.String({ format: 'uri', description: 'uri of the video channels to subscribe to' }),
  }),
  getApiV1UsersMeSubscriptionsExistQuery: t.Object({ uris: t.Array(t.String({ format: 'uri' })) }),
  getApiV1UsersMeSubscriptionsExistResponse200: t.Object({}),
  getApiV1UsersMeSubscriptionsVideosQuery: t.Object({
    categoryOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 15,
          description:
            'category id of the video (see [/videos/categories](#operation/getCategories))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 15,
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
          }),
        ),
      ]),
    ),
    isLive: t.Optional(t.Boolean()),
    tagsOneOf: t.Optional(t.Union([t.String(), t.Array(t.String(), { maxItems: 5 })])),
    tagsAllOf: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    licenceOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
          }),
        ),
      ]),
    ),
    languageOneOf: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            'language id of the video (see [/videos/languages](#operation/getLanguages))',
        }),
        t.Array(
          t.String({
            example: 'en',
            description:
              'language id of the video (see [/videos/languages](#operation/getLanguages))',
          }),
        ),
      ]),
    ),
    nsfw: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    isLocal: t.Optional(t.Boolean()),
    include: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('8'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 8], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebtorrentFiles: t.Optional(t.Boolean()),
    skipCount: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-trending',
          '-hot',
          '-best',
        ],
        {
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          default: undefined,
        },
      ),
    ),
  }),
  getApiV1UsersMeSubscriptionsBySubscriptionHandleParams: t.Object({
    subscriptionHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  deleteApiV1UsersMeSubscriptionsBySubscriptionHandleParams: t.Object({
    subscriptionHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  getApiV1UsersMeVideoPlaylistsVideosExistQuery: t.Object({ videoIds: t.Array(t.Unknown()) }),
  getApiV1UsersMeVideoPlaylistsVideosExistResponse200: t.Object({
    videoId: t.Optional(
      t.Array(
        t.Object({
          playlistElementId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          playlistId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          startTimestamp: t.Optional(t.Integer({ format: 'seconds', maximum: 9007199254740991 })),
          stopTimestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ),
    ),
  }),
  getApiV1UsersMeVideoQuotaUsedResponse200: t.Object({
    videoQuotaUsed: t.Optional(
      t.Number({ example: 16810141515, description: 'The user video quota used so far in bytes' }),
    ),
    videoQuotaUsedDaily: t.Optional(
      t.Number({ example: 1681014151, description: 'The user video quota used today in bytes' }),
    ),
  }),
  getApiV1UsersMeVideosQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  getApiV1UsersMeVideosImportsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
    targetUrl: t.Optional(t.String()),
    videoChannelSyncId: t.Optional(t.Number()),
    search: t.Optional(t.String()),
  }),
  getApiV1UsersMeVideosByVideoIdRatingParams: t.Object({ videoId: t.Unknown() }),
  listRegistrationsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    search: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['-createdAt', 'createdAt', 'state', '-state'], { default: undefined }),
    ),
  }),
  listRegistrationsResponse200: t.Object({
    data: t.Optional(t.Array(UserRegistrationSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  resendEmailToVerifyRegistrationBody: t.Object({
    email: t.String({ description: 'Registration email' }),
  }),
  deleteRegistrationParams: t.Object({
    registrationId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  acceptRegistrationParams: t.Object({
    registrationId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  rejectRegistrationParams: t.Object({
    registrationId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  verifyRegistrationEmailParams: t.Object({
    registrationId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  verifyRegistrationEmailBody: t.Object({ verificationString: t.String({ format: 'url' }) }),
  getOAuthTokenBody: t.Union([OAuthTokenPasswordSchema, OAuthTokenRefreshTokenSchema]),
  getOAuthTokenResponse200: t.Object({
    access_token: t.Optional(
      t.String({
        example: '90286a0bdf0f7315d9d3fe8dabf9e1d2be9c97d0',
        description: 'valid for 1 day',
      }),
    ),
    expires_in: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, example: 14399 })),
    refresh_token: t.Optional(
      t.String({
        example: '2e0d675df9fc96d2e4ec8a3ebbbf45eca9137bb7',
        description: 'valid for 2 weeks',
      }),
    ),
    refresh_token_expires_in: t.Optional(
      t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1209600 }),
    ),
    token_type: t.Optional(t.String({ example: 'Bearer' })),
  }),
  getUserParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getUserQuery: t.Object({ withStats: t.Optional(t.Boolean()) }),
  getUserResponse200: t.Union([UserSchema, UserWithStatsSchema]),
  putUserParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  delUserParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  confirmTwoFactorRequestParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  confirmTwoFactorRequestBody: t.Object({
    otpToken: t.String({ description: 'OTP token generated by the app' }),
    requestToken: t.String({ description: 'Token to identify the two factor request' }),
  }),
  disableTwoFactorParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  disableTwoFactorBody: t.Object({
    currentPassword: t.Optional(
      t.String({ description: 'Password of the currently authenticated user' }),
    ),
  }),
  requestTwoFactorParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  requestTwoFactorBody: t.Object({
    currentPassword: t.Optional(
      t.String({ description: 'Password of the currently authenticated user' }),
    ),
  }),
  requestTwoFactorResponse200: t.Array(RequestTwoFactorResponseSchema),
  verifyUserParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  verifyUserBody: t.Object({
    isPendingEmail: t.Optional(t.Boolean()),
    verificationString: t.String({ format: 'url' }),
  }),
  addVideoChannelSyncResponse200: t.Object({
    videoChannelSync: t.Optional(VideoChannelSyncSchema),
  }),
  delVideoChannelSyncParams: t.Object({
    channelSyncId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  triggerVideoChannelSyncParams: t.Object({
    channelSyncId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getVideoChannelsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
  }),
  addVideoChannelResponse200: t.Object({
    videoChannel: t.Optional(t.Object({ id: t.Optional(IdSchema) })),
  }),
  getVideoChannelParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  putVideoChannelParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  delVideoChannelParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  deleteApiV1VideoChannelsByChannelHandleAvatarParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  postApiV1VideoChannelsByChannelHandleAvatarPickParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  postApiV1VideoChannelsByChannelHandleAvatarPickBody: t.Form({
    avatarfile: t.Optional(t.File({ description: 'The file to upload.' })),
  }),
  postApiV1VideoChannelsByChannelHandleAvatarPickResponse200: t.Object({
    avatars: t.Optional(t.Array(ActorImageSchema)),
  }),
  deleteApiV1VideoChannelsByChannelHandleBannerParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  postApiV1VideoChannelsByChannelHandleBannerPickParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  postApiV1VideoChannelsByChannelHandleBannerPickBody: t.Form({
    bannerfile: t.Optional(t.File({ description: 'The file to upload.' })),
  }),
  postApiV1VideoChannelsByChannelHandleBannerPickResponse200: t.Object({
    banners: t.Optional(t.Array(ActorImageSchema)),
  }),
  getVideoChannelFollowersParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  getVideoChannelFollowersQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.Literal('createdAt')),
    search: t.Optional(t.String()),
  }),
  getVideoChannelFollowersResponse200: t.Object({
    data: t.Optional(t.Array(FollowSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  postApiV1VideoChannelsByChannelHandleImportVideosParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  getApiV1VideoChannelsByChannelHandleVideoPlaylistsParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  getApiV1VideoChannelsByChannelHandleVideoPlaylistsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
    playlistType: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([1, 2], {
              description: 'The video playlist type (Regular = `1`, Watch Later = `2`)',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getApiV1VideoChannelsByChannelHandleVideoPlaylistsResponse200: t.Object({
    data: t.Optional(t.Array(VideoPlaylistSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getVideoChannelVideosParams: t.Object({
    channelHandle: t.String({ example: 'my_username | my_username@example.com' }),
  }),
  getVideoChannelVideosQuery: t.Object({
    categoryOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 15,
          description:
            'category id of the video (see [/videos/categories](#operation/getCategories))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 15,
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
          }),
        ),
      ]),
    ),
    isLive: t.Optional(t.Boolean()),
    tagsOneOf: t.Optional(t.Union([t.String(), t.Array(t.String(), { maxItems: 5 })])),
    tagsAllOf: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    licenceOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
          }),
        ),
      ]),
    ),
    languageOneOf: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            'language id of the video (see [/videos/languages](#operation/getLanguages))',
        }),
        t.Array(
          t.String({
            example: 'en',
            description:
              'language id of the video (see [/videos/languages](#operation/getLanguages))',
          }),
        ),
      ]),
    ),
    nsfw: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    isLocal: t.Optional(t.Boolean()),
    include: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('8'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 8], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebtorrentFiles: t.Optional(t.Boolean()),
    skipCount: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-trending',
          '-hot',
          '-best',
        ],
        {
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          default: undefined,
        },
      ),
    ),
  }),
  getPlaylistsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.String({ example: '-createdAt' })),
    playlistType: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([1, 2], {
              description: 'The video playlist type (Regular = `1`, Watch Later = `2`)',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  getPlaylistsResponse200: t.Object({
    data: t.Optional(t.Array(VideoPlaylistSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  addPlaylistBody: t.Form({
    description: t.Optional(
      t.String({ minLength: 3, maxLength: 1000, description: 'Video playlist description' }),
    ),
    displayName: t.String({
      minLength: 1,
      maxLength: 120,
      description: 'Video playlist display name',
    }),
    privacy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              description: 'Video playlist privacy policy (see [/video-playlists/privacies])',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    thumbnailfile: t.Optional(t.File({ description: 'Video playlist thumbnail file' })),
    videoChannelId: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 })),
  }),
  addPlaylistResponse200: t.Object({
    videoPlaylist: t.Optional(
      t.Object({
        id: t.Optional(IdSchema),
        shortUUID: t.Optional(t.Unknown()),
        uuid: t.Optional(UUIDv4Schema),
      }),
    ),
  }),
  getPlaylistPrivacyPoliciesResponse200: t.Array(t.String()),
  getApiV1VideoPlaylistsByPlaylistIdParams: t.Object({
    playlistId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  putApiV1VideoPlaylistsByPlaylistIdParams: t.Object({
    playlistId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  putApiV1VideoPlaylistsByPlaylistIdBody: t.Form({
    description: t.Optional(t.String({ description: 'Video playlist description' })),
    displayName: t.Optional(
      t.String({ minLength: 1, maxLength: 120, description: 'Video playlist display name' }),
    ),
    privacy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              description: 'Video playlist privacy policy (see [/video-playlists/privacies])',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    thumbnailfile: t.Optional(t.File({ description: 'Video playlist thumbnail file' })),
    videoChannelId: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 })),
  }),
  deleteApiV1VideoPlaylistsByPlaylistIdParams: t.Object({
    playlistId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getVideoPlaylistVideosParams: t.Object({
    playlistId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getVideoPlaylistVideosQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
  }),
  addVideoPlaylistVideoParams: t.Object({
    playlistId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  addVideoPlaylistVideoBody: t.Object({
    startTimestamp: t.Optional(
      t.Integer({
        format: 'seconds',
        maximum: 9007199254740991,
        description: 'Start the video at this specific timestamp',
      }),
    ),
    stopTimestamp: t.Optional(
      t.Integer({
        format: 'seconds',
        maximum: 9007199254740991,
        description: 'Stop the video at this specific timestamp',
      }),
    ),
    videoId: t.Union([t.Unknown(), t.Unknown()], { description: 'Video to add in the playlist' }),
  }),
  addVideoPlaylistVideoResponse200: t.Object({
    videoPlaylistElement: t.Optional(
      t.Object({ id: t.Optional(t.Integer({ maximum: 9007199254740991, example: 2 })) }),
    ),
  }),
  reorderVideoPlaylistParams: t.Object({
    playlistId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  reorderVideoPlaylistBody: t.Object({
    insertAfterPosition: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description:
        'New position for the block to reorder, to add the block before the first element',
    }),
    reorderLength: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'How many element from `startPosition` to reorder',
      }),
    ),
    startPosition: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Start position of the element to reorder',
    }),
  }),
  putVideoPlaylistVideoParams: t.Object({
    playlistId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
    playlistElementId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  putVideoPlaylistVideoBody: t.Object({
    startTimestamp: t.Optional(
      t.Integer({
        format: 'seconds',
        maximum: 9007199254740991,
        description: 'Start the video at this specific timestamp',
      }),
    ),
    stopTimestamp: t.Optional(
      t.Integer({
        format: 'seconds',
        maximum: 9007199254740991,
        description: 'Stop the video at this specific timestamp',
      }),
    ),
  }),
  delVideoPlaylistVideoParams: t.Object({
    playlistId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
    playlistElementId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getVideosQuery: t.Object({
    categoryOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 15,
          description:
            'category id of the video (see [/videos/categories](#operation/getCategories))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 15,
            description:
              'category id of the video (see [/videos/categories](#operation/getCategories))',
          }),
        ),
      ]),
    ),
    isLive: t.Optional(t.Boolean()),
    tagsOneOf: t.Optional(t.Union([t.String(), t.Array(t.String(), { maxItems: 5 })])),
    tagsAllOf: t.Optional(t.Union([t.String(), t.Array(t.String())])),
    licenceOneOf: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
        }),
        t.Array(
          t.Integer({
            maximum: 9007199254740991,
            example: 2,
            description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
          }),
        ),
      ]),
    ),
    languageOneOf: t.Optional(
      t.Union([
        t.String({
          example: 'en',
          description:
            'language id of the video (see [/videos/languages](#operation/getLanguages))',
        }),
        t.Array(
          t.String({
            example: 'en',
            description:
              'language id of the video (see [/videos/languages](#operation/getLanguages))',
          }),
        ),
      ]),
    ),
    nsfw: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    isLocal: t.Optional(t.Boolean()),
    include: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('0'),
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('4'),
              t.Literal('8'),
            ]),
            t.UnionEnum([0, 1, 2, 4, 8], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 | 2 | 4 | 8 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    privacyOneOf: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    hasHLSFiles: t.Optional(t.Boolean()),
    hasWebtorrentFiles: t.Optional(t.Boolean()),
    skipCount: t.Optional(t.UnionEnum(['true', 'false'], { default: 'false' })),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(
      t.UnionEnum(
        [
          'name',
          '-duration',
          '-createdAt',
          '-publishedAt',
          '-views',
          '-likes',
          '-trending',
          '-hot',
          '-best',
        ],
        {
          description:
            'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
          default: undefined,
        },
      ),
    ),
  }),
  getVideoBlocksQuery: t.Object({
    type: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2')]),
            t.UnionEnum([1, 2], { default: undefined }),
          ]),
        )
        .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    search: t.Optional(t.String()),
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(
      t.UnionEnum(
        ['-id', 'name', '-duration', '-views', '-likes', '-dislikes', '-uuid', '-createdAt'],
        { default: undefined },
      ),
    ),
  }),
  getVideoBlocksResponse200: t.Object({
    data: t.Optional(t.Array(VideoBlacklistSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  getCategoriesResponse200: t.Array(t.String()),
  importVideoBody: t.Intersect([
    t.Union([
      t.Object({ targetUrl: t.Unknown() }),
      t.Object({ magnetUri: t.Unknown() }),
      t.Object({ torrentfile: t.Unknown() }),
    ]),
    VideoUploadRequestCommonSchema,
  ]),
  deleteApiV1VideosImportsByIdParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  postApiV1VideosImportsByIdCancelParams: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getLanguagesResponse200: t.Array(t.String()),
  getLicencesResponse200: t.Array(t.String()),
  addLiveBody: t.Form({
    category: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 15,
        description:
          'category id of the video (see [/videos/categories](#operation/getCategories))',
      }),
    ),
    channelId: t.Integer({
      maximum: 9007199254740991,
      description: 'Channel id that will contain this live video',
    }),
    commentsEnabled: t.Optional(
      t.BooleanString({ description: 'Enable or disable comments for this live video/replay' }),
    ),
    description: t.Optional(t.String({ description: 'Live video/replay description' })),
    downloadEnabled: t.Optional(
      t.BooleanString({
        description: 'Enable or disable downloading for the replay of this live video',
      }),
    ),
    language: t.Optional(
      t.String({
        example: 'en',
        description: 'language id of the video (see [/videos/languages](#operation/getLanguages))',
      }),
    ),
    latencyMode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], {
              description: 'User can select live latency mode if enabled by the instance',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    licence: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
      }),
    ),
    name: t.String({ minLength: 3, maxLength: 120, description: 'Live video/replay name' }),
    nsfw: t.Optional(
      t.BooleanString({
        description: 'Whether or not this live video/replay contains sensitive content',
      }),
    ),
    permanentLive: t.Optional(
      t.BooleanString({ description: 'User can stream multiple times in a permanent live' }),
    ),
    previewfile: t.Optional(t.File({ description: 'Live video/replay preview file' })),
    privacy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    saveReplay: t.Optional(t.BooleanString()),
    support: t.Optional(
      t.String({
        example: 'Please support our work on https://soutenir.framasoft.org/en/ <3',
        description: 'A text tell the audience how to support the creator',
      }),
    ),
    tags: t.Optional(
      t.ArrayQuery(t.String({ minLength: 2, maxLength: 30 }), {
        minItems: 1,
        maxItems: 5,
        description: 'Live video/replay tags (maximum 5 tags each between 2 and 30 characters)',
      }),
    ),
    thumbnailfile: t.Optional(t.File({ description: 'Live video/replay thumbnail file' })),
  }),
  getLiveIdParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  updateLiveIdParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getApiV1VideosLiveByIdSessionsParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getApiV1VideosLiveByIdSessionsResponse200: t.Object({
    data: t.Optional(t.Array(LiveVideoSessionResponseSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  postApiV1VideosOwnershipByIdAcceptParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  postApiV1VideosOwnershipByIdRefuseParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getPrivacyPoliciesResponse200: t.Array(t.String()),
  uploadLegacyBody: t.Intersect([
    VideoUploadRequestCommonSchema,
    t.Object({ videofile: t.File({ description: 'Video file' }) }),
  ]),
  uploadResumableQuery: t.Object({ upload_id: t.String() }),
  uploadResumableHeaders: t.Object({
    'content-range': t.String({ example: 'bytes 0-262143/2469036' }),
    'content-length': t.Number({ example: 262144 }),
  }),
  uploadResumableBody: t.Uint8Array(),
  uploadResumableInitHeaders: t.Object({
    'x-upload-content-length': t.Number({ example: 2469036 }),
    'x-upload-content-type': t.String({ example: 'video/mp4' }),
  }),
  uploadResumableCancelQuery: t.Object({ upload_id: t.String() }),
  uploadResumableCancelHeaders: t.Object({ 'content-length': t.Number({ example: 0 }) }),
  getVideoParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  putVideoParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  putVideoBody: t.Form({
    category: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 15,
        description:
          'category id of the video (see [/videos/categories](#operation/getCategories))',
      }),
    ),
    commentsEnabled: t.Optional(
      t.BooleanString({ description: 'Enable or disable comments for this video' }),
    ),
    description: t.Optional(t.String({ description: 'Video description' })),
    downloadEnabled: t.Optional(
      t.BooleanString({ description: 'Enable or disable downloading for this video' }),
    ),
    language: t.Optional(
      t.String({
        example: 'en',
        description: 'language id of the video (see [/videos/languages](#operation/getLanguages))',
      }),
    ),
    licence: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 2,
        description: 'licence id of the video (see [/videos/licences](#operation/getLicences))',
      }),
    ),
    name: t.Optional(t.String({ minLength: 3, maxLength: 120, description: 'Video name' })),
    nsfw: t.Optional(
      t.BooleanString({ description: 'Whether or not this video contains sensitive content' }),
    ),
    originallyPublishedAt: t.Optional(
      t.Date({ description: 'Date when the content was originally published' }),
    ),
    previewfile: t.Optional(t.File({ description: 'Video preview file' })),
    privacy: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3'), t.Literal('4')]),
            t.UnionEnum([1, 2, 3, 4], {
              description:
                'privacy id of the video (see [/videos/privacies](#operation/getPrivacyPolicies))',
              default: undefined,
            }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    scheduleUpdate: t.Optional(VideoScheduledUpdateSchema),
    support: t.Optional(
      t.String({
        example: 'Please support our work on https://soutenir.framasoft.org/en/ <3',
        description: 'A text tell the audience how to support the video creator',
      }),
    ),
    tags: t.Optional(
      t.ArrayQuery(t.String({ minLength: 2, maxLength: 30 }), {
        minItems: 1,
        maxItems: 5,
        description: 'Video tags (maximum 5 tags each between 2 and 30 characters)',
      }),
    ),
    thumbnailfile: t.Optional(t.File({ description: 'Video thumbnail file' })),
    waitTranscoding: t.Optional(
      t.String({ description: 'Whether or not we wait transcoding before publish the video' }),
    ),
  }),
  delVideoParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  addVideoBlockParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  delVideoBlockParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getVideoCaptionsParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getVideoCaptionsResponse200: t.Object({
    data: t.Optional(t.Array(VideoCaptionSchema)),
    total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  }),
  addVideoCaptionParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
    captionLanguage: t.String({
      example: 'en',
      description: 'language id of the video (see [/videos/languages](#operation/getLanguages))',
    }),
  }),
  addVideoCaptionBody: t.Form({
    captionfile: t.Optional(t.File({ description: 'The file to upload.' })),
  }),
  delVideoCaptionParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
    captionLanguage: t.String({
      example: 'en',
      description: 'language id of the video (see [/videos/languages](#operation/getLanguages))',
    }),
  }),
  getApiV1VideosByIdCommentThreadsParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getApiV1VideosByIdCommentThreadsQuery: t.Object({
    start: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 15 })),
    sort: t.Optional(t.UnionEnum(['-createdAt', '-totalReplies'], { default: undefined })),
  }),
  postApiV1VideosByIdCommentThreadsParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  postApiV1VideosByIdCommentThreadsBody: t.Object({ text: t.Unknown() }),
  getApiV1VideosByIdCommentThreadsByThreadIdParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
    threadId: t.Integer({ maximum: 9007199254740991 }),
  }),
  postApiV1VideosByIdCommentsByCommentIdParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
    commentId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  postApiV1VideosByIdCommentsByCommentIdBody: t.Object({ text: t.Unknown() }),
  deleteApiV1VideosByIdCommentsByCommentIdParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
    commentId: t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
  }),
  getVideoDescParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getVideoDescResponse200: t.Union([
    t.String({
      minLength: 3,
      maxLength: 10000,
      example:
        '**[Want to help to translate this video?](https://weblate.framasoft.org/projects/what-is-peertube-video/)**\\r\\n\\r\\n**Take back the control of your videos! [#JoinPeertube](https://joinpeertube.org)**\n',
    }),
    t.Null(),
  ]),
  postApiV1VideosByIdGiveOwnershipParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  postApiV1VideosByIdGiveOwnershipBody: t.Object({ username: t.String() }),
  delVideoHLSParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getApiV1VideosByIdLiveSessionParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  putApiV1VideosByIdRateParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  putApiV1VideosByIdRateBody: t.Object({
    rating: t.UnionEnum(['like', 'dislike'], { default: undefined }),
  }),
  getVideoSourceParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getApiV1VideosByIdStatsOverallParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getApiV1VideosByIdStatsOverallQuery: t.Object({
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
  }),
  getApiV1VideosByIdStatsRetentionParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  getApiV1VideosByIdStatsTimeseriesByMetricParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
    metric: t.UnionEnum(['viewers', 'aggregateWatchTime'], { default: undefined }),
  }),
  getApiV1VideosByIdStatsTimeseriesByMetricQuery: t.Object({
    startDate: t.Optional(t.Date()),
    endDate: t.Optional(t.Date()),
  }),
  postApiV1VideosByIdStudioEditParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  postApiV1VideosByIdStudioEditBody: t.ArrayQuery(
    t.Union([
      t.Object(
        {
          name: t.Optional(t.Literal('cut')),
          options: t.Optional(
            t.Object({
              end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            }),
          ),
        },
        { title: 'cut' },
      ),
      t.Object(
        {
          name: t.Optional(t.Literal('add-intro')),
          options: t.Optional(t.Object({ file: t.Optional(t.File()) })),
        },
        { title: 'add-intro' },
      ),
      t.Object(
        {
          name: t.Optional(t.Literal('add-outro')),
          options: t.Optional(t.Object({ file: t.Optional(t.File()) })),
        },
        { title: 'add-outro' },
      ),
      t.Object(
        {
          name: t.Optional(t.Literal('add-watermark')),
          options: t.Optional(t.Object({ file: t.Optional(t.File()) })),
        },
        { title: 'add-watermark' },
      ),
    ]),
  ),
  requestVideoTokenParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  createVideoTranscodingParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  createVideoTranscodingBody: t.Object({
    transcodingType: t.UnionEnum(['hls', 'webtorrent'], { default: undefined }),
  }),
  addViewParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  putApiV1VideosByIdWatchingParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
  delVideoWebTorrentParams: t.Object({
    id: t.Union([
      t.Integer({ minimum: 1, maximum: 9007199254740991, example: 42 }),
      t.String({
        format: 'uuid',
        pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
        minLength: 36,
        maxLength: 36,
        example: '9c9de5e8-0a1e-484a-b099-e80766180a6d',
      }),
      t.String({
        example: '2y84q2MQUMWPbiEcxNXMgC',
        description: 'translation of a uuid v4 with a bigger alphabet to have a shorter uuid',
      }),
    ]),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
