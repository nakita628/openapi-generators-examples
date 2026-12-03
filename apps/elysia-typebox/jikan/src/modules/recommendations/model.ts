import { t, type UnwrapSchema } from 'elysia'

export const RecommendationsModel = {
  getRecentAnimeRecommendationsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getRecentMangaRecommendationsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type RecommendationsModel = {
  [k in keyof typeof RecommendationsModel]: UnwrapSchema<(typeof RecommendationsModel)[k]>
}
