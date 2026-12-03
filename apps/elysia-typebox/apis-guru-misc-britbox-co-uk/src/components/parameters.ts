import { t } from 'elysia'

export const DeviceParamsSchema = t.String({ default: 'web_browser' })

export const FeatureFlagsParamsSchema = t.Array(
  t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
)

export const ItemTypeParamsSchema = t.UnionEnum(
  ['movie', 'show', 'season', 'episode', 'program', 'link', 'trailer', 'channel', 'customAsset'],
  { default: undefined },
)

export const LanguageParamsSchema = t.String()

export const ListOrderParamsSchema = t.UnionEnum(['asc', 'desc'], { default: 'desc' })

export const ListOrderByParamsSchema = t.UnionEnum(['a-z', 'release-year', 'date-added'], {
  default: undefined,
})

export const MediaFileDeliveryParamsSchema = t.Array(
  t.UnionEnum(['stream', 'progressive', 'download'], { default: undefined }),
)

export const MediaFileFormatsParamsSchema = t.Array(
  t.UnionEnum(['mp4', 'mpd', 'hls', 'external'], { default: undefined }),
)

export const MediaFileResolutionParamsSchema = t.UnionEnum(
  ['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External'],
  { default: undefined },
)

export const SegmentsParamsSchema = t.Array(t.String())

export const SubscriptionParamsSchema = t.String()
