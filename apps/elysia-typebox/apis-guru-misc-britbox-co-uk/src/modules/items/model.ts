import { t, type UnwrapSchema } from 'elysia'
import { MediaFileSchema } from '../../components/schemas'

export const ItemsModel = {
  getItemParams: t.Object({ itemId: t.String() }),
  getItemQuery: t.Object({
    max_rating: t.Optional(t.String()),
    expand: t.Optional(
      t.UnionEnum(['all', 'children', 'ancestors', 'parent'], { default: undefined }),
    ),
    select_season: t.Optional(t.UnionEnum(['first', 'latest'], { default: undefined })),
    use_custom_id: t.Optional(t.Boolean()),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItemChildrenListParams: t.Object({ itemId: t.String() }),
  getItemChildrenListQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 12 })),
    max_rating: t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getItemRelatedListParams: t.Object({ itemId: t.String() }),
  getItemRelatedListQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 12 })),
    max_rating: t.Optional(t.String()),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getPublicItemMediaFilesParams: t.Object({ itemId: t.String() }),
  getPublicItemMediaFilesQuery: t.Object({
    delivery: t.Array(t.UnionEnum(['stream', 'progressive', 'download'], { default: undefined })),
    resolution: t.UnionEnum(['HD-4K', 'HD-1080', 'HD-720', 'SD', 'External'], {
      default: undefined,
    }),
    formats: t.Optional(
      t.Array(t.UnionEnum(['mp4', 'mpd', 'hls', 'external'], { default: undefined })),
    ),
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
  getPublicItemMediaFilesResponse200: t.Array(MediaFileSchema),
  getAnonNextPlaybackItemParams: t.Object({ itemId: t.String() }),
  getAnonNextPlaybackItemQuery: t.Object({
    max_rating: t.Optional(t.String()),
    expand: t.Optional(t.UnionEnum(['parent', 'ancestors'], { default: undefined })),
    device: t.Optional(t.String({ default: 'web_browser' })),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
