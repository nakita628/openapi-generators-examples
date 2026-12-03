import { t, type UnwrapSchema } from 'elysia'

export const MediaLibraryModel = {
  mediaLibraryAssetsListParams: t.Object({
    business_id: t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
  }),
  mediaLibraryAssetsListQuery: t.Object({
    names: t.Optional(t.Array(t.String())),
    asset_ids: t.Optional(t.Array(t.String({ pattern: '^\\d+$' }))),
    asset_types: t.Optional(
      t.Array(
        t.UnionEnum(['IMAGE', 'VIDEO'], {
          description: 'Type of media library asset.',
          default: undefined,
        }),
      ),
    ),
    has_been_promoted: t.Optional(t.Boolean()),
    from_date: t.Optional(t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$' })),
    to_date: t.Optional(t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}$' })),
    tags: t.Optional(t.Array(t.String())),
    sort_order: t.Optional(
      t.UnionEnum(['ASC', 'DESC'], {
        description: 'Sort order for results by creation date.',
        default: undefined,
      }),
    ),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
    pagination_token: t.Optional(t.String()),
  }),
  mediaLibraryAssetsCreateParams: t.Object({
    business_id: t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
  }),
  mediaLibraryAssetsDeleteParams: t.Object({
    business_id: t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
  }),
  mediaLibraryAssetsDeleteQuery: t.Object({
    asset_ids: t.Array(t.String({ pattern: '^\\d+$' }), { minItems: 1, maxItems: 100 }),
  }),
  mediaLibraryAssetsUpdateParams: t.Object({
    business_id: t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
  }),
  mediaLibraryAssetsReadParams: t.Object({
    business_id: t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
    asset_id: t.String({ pattern: '^\\d+$', minLength: 1, maxLength: 20 }),
  }),
} as const

export type MediaLibraryModel = {
  [k in keyof typeof MediaLibraryModel]: UnwrapSchema<(typeof MediaLibraryModel)[k]>
}
