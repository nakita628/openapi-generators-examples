import { t } from 'elysia'
import {
  IdSchema,
  JobTypeSchema,
  NSFWFlagSchema,
  ShortUUIDSchema,
  UUIDv4Schema,
  UserRoleSchema,
  VideoAIUsageSetSchema,
  VideoCategorySetSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
} from './schemas'

export const StartParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const CountParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 15 })

export const SortParamsSchema = t.String({ example: '-createdAt' })

export const SearchParamsSchema = t.String()

export const SearchTargetParamsSchema = t.UnionEnum(['local', 'search-index'], {
  default: undefined,
})

export const MySubscriptionSortParamsSchema = t.UnionEnum(
  ['-id', '-createdAt', '-channelUpdatedAt'],
  { default: undefined },
)

export const VideosSortParamsSchema = t.UnionEnum(
  [
    'name',
    '-duration',
    '-createdAt',
    '-publishedAt',
    '-views',
    '-likes',
    '-comments',
    '-trending',
    '-hot',
    '-best',
  ],
  {
    description:
      'Sort videos by criteria (prefixing with `-` means `DESC` order):\n  * `hot` - Adaptation of Reddit "hot" algorithm taking into account video views, likes, dislikes and comments and publication date\n  * `best` - Same than `hot`, but also takes into account user video history\n  * `trending` - Sort videos by recent views ("recent" is defined by the admin)\n  * `views` - Sort videos using their `views` counter\n  * `publishedAt` - Sort by video publication date (when it became publicly available)\n',
    default: undefined,
  },
)

export const VideosSearchSortParamsSchema = t.UnionEnum(
  ['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match'],
  { default: undefined },
)

export const CommentsSortParamsSchema = t.UnionEnum(['-createdAt', '-totalReplies'], {
  default: undefined,
})

export const BlacklistsSortParamsSchema = t.UnionEnum(
  ['-id', 'name', '-duration', '-views', '-likes', '-dislikes', '-uuid', '-createdAt'],
  { default: undefined },
)

export const UsersSearchParamsSchema = t.String()

export const UsersBlockedParamsSchema = t.Boolean()

export const UsersRoleParamsSchema = UserRoleSchema

export const UsersSortParamsSchema = t.UnionEnum(['-id', '-username', '-createdAt'], {
  default: undefined,
})

export const AbusesSortParamsSchema = t.UnionEnum(['-id', '-createdAt', '-state'], {
  default: undefined,
})

export const VideoRedundanciesSortParamsSchema = t.Literal('name')

export const FollowersSortParamsSchema = t.Literal('createdAt')

export const RegistrationTokenSortParamsSchema = t.Literal('createdAt')

export const RunnerSortParamsSchema = t.Literal('createdAt')

export const RunnerJobSortParamsSchema = t.UnionEnum(
  ['updatedAt', 'createdAt', 'priority', 'state', 'progress'],
  { default: undefined },
)

export const NameParamsSchema = t.String({ example: 'chocobozzz | chocobozzz@example.org' })

export const IdParamsSchema = IdSchema

export const TokenSessionIdParamsSchema = IdSchema

export const UserIdParamsSchema = IdSchema

export const RegistrationIdParamsSchema = IdSchema

export const IdOrUUIDParamsSchema = t.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])

export const PlaylistIdParamsSchema = IdSchema

export const VideoIdOrUUIDParamsSchema = t.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])

export const PlaylistElementIdParamsSchema = IdSchema

export const AbuseIdParamsSchema = IdSchema

export const AbuseMessageIdParamsSchema = IdSchema

export const CaptionLanguageParamsSchema = VideoLanguageSetSchema

export const ChannelHandleParamsSchema = t.String({
  example: 'my_username | my_username@example.com',
})

export const ChannelSyncIdParamsSchema = IdSchema

export const SubscriptionHandleParamsSchema = t.String({
  example: 'my_username | my_username@example.com',
})

export const ThreadIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CommentIdParamsSchema = IdSchema

export const CommentMaxDepthParamsSchema = t.Integer({ minimum: 1, maximum: 10, default: 5 })

export const CommentRepliesPerLevelParamsSchema = t.Integer({
  minimum: 1,
  maximum: 30,
  default: 10,
})

export const CommentRepliesSortParamsSchema = t.UnionEnum(['createdAt', '-createdAt'], {
  default: 'createdAt',
})

export const IsLiveParamsSchema = t.Boolean()

export const IncludeScheduledLiveParamsSchema = t.Boolean()

export const CategoryOneOfParamsSchema = t.Union([
  VideoCategorySetSchema,
  t.Array(VideoCategorySetSchema),
])

export const TagsOneOfParamsSchema = t.Union([t.String(), t.Array(t.String(), { maxItems: 5 })])

export const TagsAllOfParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const LanguageOneOfParamsSchema = t.Union([
  VideoLanguageSetSchema,
  t.Array(VideoLanguageSetSchema),
])

export const AutoTagOneOfVideoParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const StateOneOfVideoParamsSchema = t.Union([t.Unknown(), t.Array(t.Unknown())])

export const ChannelNameOneOfParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const AutoTagOneOfCommentParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const IsHeldForReviewParamsSchema = t.Boolean()

export const LicenceOneOfParamsSchema = t.Union([
  VideoLicenceSetSchema,
  t.Array(VideoLicenceSetSchema),
])

export const SkipCountParamsSchema = t.UnionEnum(['true', 'false'], { default: 'false' })

export const NsfwParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const NsfwFlagsIncludedParamsSchema = NSFWFlagSchema

export const NsfwFlagsExcludedParamsSchema = NSFWFlagSchema

export const AiUsageOneOfParamsSchema = t.Union([
  VideoAIUsageSetSchema,
  t.Array(VideoAIUsageSetSchema),
])

export const IsLocalParamsSchema = t.Boolean()

export const HasHLSFilesParamsSchema = t.Boolean()

export const HasWebVideoFilesParamsSchema = t.Boolean()

export const PrivacyOneOfParamsSchema = VideoPrivacySetSchema

export const ExcludeAlreadyWatchedParamsSchema = t.Boolean()

export const UuidsParamsSchema = t.Array(t.String())

export const HostParamsSchema = t.String()

export const HandlesParamsSchema = t.Array(t.String())

export const IncludeParamsSchema = t.UnionEnum([0, 1, 2, 4, 8, 16, 32], { default: undefined })

export const SubscriptionsUrisParamsSchema = t.Array(t.String({ format: 'uri' }))

export const NpmNameParamsSchema = t.String({ example: 'peertube-plugin-auth-ldap' })

export const JobTypeParamsSchema = JobTypeSchema

export const FollowStateParamsSchema = t.UnionEnum(['pending', 'accepted'], { default: undefined })

export const ActorTypeParamsSchema = t.UnionEnum(
  ['Person', 'Application', 'Group', 'Service', 'Organization'],
  { default: undefined },
)

export const StaticFilenameParamsSchema = t.String()

export const VideoFileTokenParamsSchema = t.String()

export const ReinjectVideoFileTokenParamsSchema = t.Boolean()

export const VideoPlaylistTypeParamsSchema = VideoPlaylistTypeSetSchema

export const RegistrationTokenIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const RunnerIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const JobUUIDParamsSchema = UUIDv4Schema

export const PasswordIdParamsSchema = IdSchema

export const OnLocalVideoParamsSchema = t.Boolean()

export const IncludeMutedParamsSchema = t.Boolean()

export const VideoChannelIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const VideoIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SearchVideoForCommentsParamsSchema = t.String()

export const SearchAccountForCommentsParamsSchema = t.String()

export const VideoPasswordHeaderParamsSchema = t.String()

export const ResumableUploadInitContentLengthHeaderParamsSchema = t.Number({ example: 2469036 })

export const ResumableUploadInitContentTypeHeaderParamsSchema = t.String({ example: 'video/mp4' })

export const ResumableUploadChunkContentRangeHeaderParamsSchema = t.String({
  example: 'bytes 0-262143/2469036',
})

export const ResumableUploadChunkContentLengthHeaderParamsSchema = t.Number({ example: 262144 })

export const ResumableUploadIdParamsSchema = t.String()

export const LogoTypeParamParamsSchema = t.UnionEnum(
  ['favicon', 'header-wide', 'header-square', 'opengraph'],
  { default: undefined },
)

export const IncludeCollaborationsParamsSchema = t.Boolean()

export const CollaboratorIdParamsSchema = IdSchema
