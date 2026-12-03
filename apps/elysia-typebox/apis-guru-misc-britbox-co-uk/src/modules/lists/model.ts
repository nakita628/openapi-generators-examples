import { t, type UnwrapSchema } from 'elysia'
import { ItemListSchema } from '../../components/schemas'

export const ListsModel = {
  getListsQuery: t.Object({
    ids: t.Array(t.String()),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 12 })),
    max_rating: t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    order_by: t.Optional(
      t.UnionEnum(['a-z', 'release-year', 'date-added'], { default: undefined }),
    ),
    item_type: t.Optional(
      t.UnionEnum(
        [
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ],
        { default: undefined },
      ),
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
  getListsResponse200: t.Array(ItemListSchema),
  getListParams: t.Object({ id: t.String() }),
  getListQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647, default: 1 })),
    page_size: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 12 })),
    max_rating: t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
    order_by: t.Optional(
      t.UnionEnum(['a-z', 'release-year', 'date-added'], { default: undefined }),
    ),
    param: t.Optional(t.String()),
    item_type: t.Optional(
      t.UnionEnum(
        [
          'movie',
          'show',
          'season',
          'episode',
          'program',
          'link',
          'trailer',
          'channel',
          'customAsset',
        ],
        { default: undefined },
      ),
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
} as const

export type ListsModel = { [k in keyof typeof ListsModel]: UnwrapSchema<(typeof ListsModel)[k]> }
