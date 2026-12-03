import { t, type UnwrapSchema } from 'elysia'
import { GifSchema, MetaSchema, PaginationSchema } from '../../components/schemas'

export const GifsModel = {
  getGifsByIdQuery: t.Object({ ids: t.Optional(t.String()) }),
  getGifsByIdResponse200: t.Object({
    data: t.Optional(t.Array(GifSchema)),
    meta: t.Optional(MetaSchema),
    pagination: t.Optional(PaginationSchema),
  }),
  randomGifQuery: t.Object({ tag: t.Optional(t.String()), rating: t.Optional(t.String()) }),
  randomGifResponse200: t.Object({ data: t.Optional(GifSchema), meta: t.Optional(MetaSchema) }),
  searchGifsQuery: t.Object({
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
  searchGifsResponse200: t.Object({
    data: t.Optional(t.Array(GifSchema)),
    meta: t.Optional(MetaSchema),
    pagination: t.Optional(PaginationSchema),
  }),
  translateGifQuery: t.Object({ s: t.String() }),
  translateGifResponse200: t.Object({ data: t.Optional(GifSchema), meta: t.Optional(MetaSchema) }),
  trendingGifsQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 25 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    rating: t.Optional(t.String()),
  }),
  trendingGifsResponse200: t.Object({
    data: t.Optional(t.Array(GifSchema)),
    meta: t.Optional(MetaSchema),
    pagination: t.Optional(PaginationSchema),
  }),
  getGifByIdParams: t.Object({
    gifId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getGifByIdResponse200: t.Object({ data: t.Optional(GifSchema), meta: t.Optional(MetaSchema) }),
} as const

export type GifsModel = { [k in keyof typeof GifsModel]: UnwrapSchema<(typeof GifsModel)[k]> }
