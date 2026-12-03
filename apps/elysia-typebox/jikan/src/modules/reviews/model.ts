import { t, type UnwrapSchema } from 'elysia'

export const ReviewsModel = {
  getRecentAnimeReviewsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    preliminary: t.Optional(t.Boolean()),
    spoilers: t.Optional(t.Boolean()),
  }),
  getRecentAnimeReviewsResponse200: t.Unknown(),
  getRecentMangaReviewsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    preliminary: t.Optional(t.Boolean()),
    spoilers: t.Optional(t.Boolean()),
  }),
  getRecentMangaReviewsResponse200: t.Unknown(),
} as const

export type ReviewsModel = {
  [k in keyof typeof ReviewsModel]: UnwrapSchema<(typeof ReviewsModel)[k]>
}
