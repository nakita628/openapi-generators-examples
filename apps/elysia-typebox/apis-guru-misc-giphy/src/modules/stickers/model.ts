import { t, type UnwrapSchema } from 'elysia'
import { GifSchema, MetaSchema, PaginationSchema } from '../../components/schemas'

export const StickersModel = {
  randomStickerQuery: t.Object({ tag: t.Optional(t.String()), rating: t.Optional(t.String()) }),
  randomStickerResponse200: t.Object({ data: t.Optional(GifSchema), meta: t.Optional(MetaSchema) }),
  searchStickersQuery: t.Object({
    q: t.String(),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 25 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    rating: t.Optional(t.String()),
    lang: t.Optional(t.String()),
  }),
  searchStickersResponse200: t.Object({
    data: t.Optional(t.Array(GifSchema)),
    meta: t.Optional(MetaSchema),
    pagination: t.Optional(PaginationSchema),
  }),
  translateStickerQuery: t.Object({ s: t.String() }),
  translateStickerResponse200: t.Object({
    data: t.Optional(GifSchema),
    meta: t.Optional(MetaSchema),
  }),
  trendingStickersQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 25 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    rating: t.Optional(t.String()),
  }),
  trendingStickersResponse200: t.Object({
    data: t.Optional(t.Array(GifSchema)),
    meta: t.Optional(MetaSchema),
    pagination: t.Optional(PaginationSchema),
  }),
} as const

export type StickersModel = {
  [k in keyof typeof StickersModel]: UnwrapSchema<(typeof StickersModel)[k]>
}
