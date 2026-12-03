import { t, type UnwrapSchema } from 'elysia'

export const PageModel = {
  getPageQuery: t.Object({
    path: t.String(),
    list_page_size: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 12 }),
    ),
    list_page_size_large: t.Optional(
      t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 50 }),
    ),
    max_list_prefetch: t.Optional(
      t.Integer({ format: 'int32', minimum: 0, maximum: 15, default: 2 }),
    ),
    item_detail_expand: t.Optional(
      t.UnionEnum(['all', 'children', 'ancestors'], { default: undefined }),
    ),
    item_detail_select_season: t.Optional(t.UnionEnum(['first', 'latest'], { default: undefined })),
    text_entry_format: t.Optional(t.UnionEnum(['markdown', 'html'], { default: 'markdown' })),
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
} as const

export type PageModel = { [k in keyof typeof PageModel]: UnwrapSchema<(typeof PageModel)[k]> }
