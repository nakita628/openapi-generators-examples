import { t, type UnwrapSchema } from 'elysia'
import { TvResultSchema } from '../../components/schemas'

export const TvModel = {
  getTvByTvIdParams: t.Object({ tvId: t.Number({ example: 76479 }) }),
  getTvByTvIdQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
  getTvByTvIdSeasonBySeasonIdParams: t.Object({
    tvId: t.Number({ example: 76479 }),
    seasonId: t.Number({ example: 1 }),
  }),
  getTvByTvIdSeasonBySeasonIdQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
  getTvByTvIdRecommendationsParams: t.Object({ tvId: t.Number({ example: 76479 }) }),
  getTvByTvIdRecommendationsQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getTvByTvIdRecommendationsResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(TvResultSchema)),
  }),
  getTvByTvIdSimilarParams: t.Object({ tvId: t.Number({ example: 76479 }) }),
  getTvByTvIdSimilarQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getTvByTvIdSimilarResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(TvResultSchema)),
  }),
  getTvByTvIdRatingsParams: t.Object({ tvId: t.Number({ example: 76479 }) }),
  getTvByTvIdRatingsResponse200: t.Object({
    title: t.Optional(t.String({ example: 'The Boys' })),
    year: t.Optional(t.Number({ example: 2019 })),
    url: t.Optional(t.String({ example: 'http://www.rottentomatoes.com/m/mulan_2020/' })),
    criticsScore: t.Optional(t.Number({ example: 85 })),
    criticsRating: t.Optional(t.UnionEnum(['Rotten', 'Fresh'], { default: undefined })),
  }),
} as const

export type TvModel = { [k in keyof typeof TvModel]: UnwrapSchema<(typeof TvModel)[k]> }
