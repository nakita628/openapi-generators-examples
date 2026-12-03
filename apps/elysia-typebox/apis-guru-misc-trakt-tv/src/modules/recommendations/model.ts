import { t, type UnwrapSchema } from 'elysia'

export const RecommendationsModel = {
  GetMovieRecommendationsQuery: t.Object({
    ignore_collected: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    ignore_watchlisted: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
  }),
  GetMovieRecommendationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  HideAMovieRecommendationParams: t.Object({ id: t.String() }),
  HideAMovieRecommendationHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  GetShowRecommendationsQuery: t.Object({
    ignore_collected: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    ignore_watchlisted: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
  }),
  GetShowRecommendationsHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
  HideAShowRecommendationParams: t.Object({ id: t.String() }),
  HideAShowRecommendationHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type RecommendationsModel = {
  [k in keyof typeof RecommendationsModel]: UnwrapSchema<(typeof RecommendationsModel)[k]>
}
