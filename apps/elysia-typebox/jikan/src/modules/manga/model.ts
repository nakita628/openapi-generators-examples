import { t, type UnwrapSchema } from 'elysia'
import { MangaSchema, MangaFullSchema, RelationSchema } from '../../components/schemas'

export const MangaModel = {
  getMangaFullByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaFullByIdResponse200: t.Object({ data: t.Optional(MangaFullSchema) }),
  getMangaByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaByIdResponse200: t.Object({ data: t.Optional(MangaSchema) }),
  getMangaCharactersParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaNewsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaNewsQuery: t.Object({ page: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  getMangaTopicsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaTopicsQuery: t.Object({
    filter: t.Optional(t.UnionEnum(['all', 'episode', 'other'], { default: undefined })),
  }),
  getMangaPicturesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaStatisticsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaMoreInfoParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaRecommendationsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaUserUpdatesParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaUserUpdatesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getMangaReviewsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaReviewsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    preliminary: t.Optional(t.Boolean()),
    spoilers: t.Optional(t.Boolean()),
  }),
  getMangaRelationsParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaRelationsResponse200: t.Object({ data: t.Optional(t.Array(RelationSchema)) }),
  getMangaExternalParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getMangaSearchQuery: t.Object({
    unapproved: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    type: t.Optional(
      t.UnionEnum(['manga', 'novel', 'lightnovel', 'oneshot', 'doujin', 'manhwa', 'manhua'], {
        description: 'Available Manga types',
        default: undefined,
      }),
    ),
    score: t.Optional(t.Number()),
    min_score: t.Optional(t.Number()),
    max_score: t.Optional(t.Number()),
    status: t.Optional(
      t.UnionEnum(['publishing', 'complete', 'hiatus', 'discontinued', 'upcoming'], {
        description: 'Available Manga statuses',
        default: undefined,
      }),
    ),
    sfw: t.Optional(t.Boolean()),
    genres: t.Optional(t.String()),
    genres_exclude: t.Optional(t.String()),
    order_by: t.Optional(
      t.UnionEnum(
        [
          'mal_id',
          'title',
          'start_date',
          'end_date',
          'chapters',
          'volumes',
          'score',
          'scored_by',
          'rank',
          'popularity',
          'members',
          'favorites',
        ],
        { description: 'Available Manga order_by properties', default: undefined },
      ),
    ),
    sort: t.Optional(
      t.UnionEnum(['desc', 'asc'], {
        description: 'Search query sort direction',
        default: undefined,
      }),
    ),
    letter: t.Optional(t.String()),
    magazines: t.Optional(t.String()),
    start_date: t.Optional(t.String()),
    end_date: t.Optional(t.String()),
  }),
} as const

export type MangaModel = { [k in keyof typeof MangaModel]: UnwrapSchema<(typeof MangaModel)[k]> }
