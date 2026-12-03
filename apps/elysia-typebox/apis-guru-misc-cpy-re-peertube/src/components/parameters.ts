import { t } from 'elysia'
import {
  IdSchema,
  ShortUUIDSchema,
  UUIDv4Schema,
  VideoCategorySetSchema,
  VideoLanguageSetSchema,
  VideoLicenceSetSchema,
  VideoPlaylistTypeSetSchema,
  VideoPrivacySetSchema,
} from './schemas'

export const AbuseIdParamsSchema = IdSchema

export const AbuseMessageIdParamsSchema = IdSchema

export const AbusesSortParamsSchema = t.UnionEnum(['-id', '-createdAt', '-state'], {
  default: undefined,
})

export const ActorTypeParamsSchema = t.UnionEnum(
  ['Person', 'Application', 'Group', 'Service', 'Organization'],
  { default: undefined },
)

export const BlacklistsSortParamsSchema = t.UnionEnum(
  ['-id', 'name', '-duration', '-views', '-likes', '-dislikes', '-uuid', '-createdAt'],
  { default: undefined },
)

export const CaptionLanguageParamsSchema = VideoLanguageSetSchema

export const CategoryOneOfParamsSchema = t.Union([
  VideoCategorySetSchema,
  t.Array(VideoCategorySetSchema),
])

export const ChannelHandleParamsSchema = t.String({
  example: 'my_username | my_username@example.com',
})

export const ChannelSyncIdParamsSchema = IdSchema

export const CommentIdParamsSchema = IdSchema

export const CommentsSortParamsSchema = t.UnionEnum(['-createdAt', '-totalReplies'], {
  default: undefined,
})

export const CountParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 15 })

export const FollowStateParamsSchema = t.UnionEnum(['pending', 'accepted'], { default: undefined })

export const FollowersSortParamsSchema = t.Literal('createdAt')

export const HasHLSFilesParamsSchema = t.Boolean()

export const HasWebtorrentFilesParamsSchema = t.Boolean()

export const IdParamsSchema = IdSchema

export const IdOrUUIDParamsSchema = t.Union([IdSchema, UUIDv4Schema, ShortUUIDSchema])

export const IncludeParamsSchema = t.UnionEnum([0, 1, 2, 4, 8], { default: undefined })

export const IsLiveParamsSchema = t.Boolean()

export const IsLocalParamsSchema = t.Boolean()

export const JobTypeParamsSchema = t.UnionEnum(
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
)

export const LanguageOneOfParamsSchema = t.Union([
  VideoLanguageSetSchema,
  t.Array(VideoLanguageSetSchema),
])

export const LicenceOneOfParamsSchema = t.Union([
  VideoLicenceSetSchema,
  t.Array(VideoLicenceSetSchema),
])

export const NameParamsSchema = t.String({ example: 'chocobozzz | chocobozzz@example.org' })

export const NpmNameParamsSchema = t.String({ example: 'peertube-plugin-auth-ldap' })

export const NsfwParamsSchema = t.UnionEnum(['true', 'false'], { default: undefined })

export const PlaylistElementIdParamsSchema = IdSchema

export const PlaylistIdParamsSchema = IdSchema

export const PrivacyOneOfParamsSchema = VideoPrivacySetSchema

export const RegistrationIdParamsSchema = IdSchema

export const ReinjectVideoFileTokenParamsSchema = t.Boolean()

export const SearchParamsSchema = t.String()

export const SearchTargetParamsSchema = t.UnionEnum(['local', 'search-index'], {
  default: undefined,
})

export const SkipCountParamsSchema = t.UnionEnum(['true', 'false'], { default: 'false' })

export const SortParamsSchema = t.String({ example: '-createdAt' })

export const StartParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StaticFilenameParamsSchema = t.String()

export const SubscriptionHandleParamsSchema = t.String({
  example: 'my_username | my_username@example.com',
})

export const SubscriptionsUrisParamsSchema = t.Array(t.String({ format: 'uri' }))

export const TagsAllOfParamsSchema = t.Union([t.String(), t.Array(t.String())])

export const TagsOneOfParamsSchema = t.Union([t.String(), t.Array(t.String(), { maxItems: 5 })])

export const ThreadIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UsersBlockedParamsSchema = t.Boolean()

export const UsersSearchParamsSchema = t.String()

export const UsersSortParamsSchema = t.UnionEnum(['-id', '-username', '-createdAt'], {
  default: undefined,
})

export const UuidsParamsSchema = t.Array(t.String())

export const VideoFileTokenParamsSchema = t.String()

export const VideoPlaylistTypeParamsSchema = VideoPlaylistTypeSetSchema

export const VideoRedundanciesSortParamsSchema = t.Literal('name')

export const VideosSearchSortParamsSchema = t.UnionEnum(
  ['name', '-duration', '-createdAt', '-publishedAt', '-views', '-likes', '-match'],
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
