import { t, type UnwrapSchema } from 'elysia'
import { MovieResultSchema } from '../../components/schemas'

export const MovieModel = {
  getMovieByMovieIdParams: t.Object({ movieId: t.Number({ example: 337401 }) }),
  getMovieByMovieIdQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
  getMovieByMovieIdRecommendationsParams: t.Object({ movieId: t.Number({ example: 337401 }) }),
  getMovieByMovieIdRecommendationsQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getMovieByMovieIdRecommendationsResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(MovieResultSchema)),
  }),
  getMovieByMovieIdSimilarParams: t.Object({ movieId: t.Number({ example: 337401 }) }),
  getMovieByMovieIdSimilarQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getMovieByMovieIdSimilarResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(MovieResultSchema)),
  }),
  getMovieByMovieIdRatingsParams: t.Object({ movieId: t.Number({ example: 337401 }) }),
  getMovieByMovieIdRatingsResponse200: t.Object({
    title: t.Optional(t.String({ example: 'Mulan' })),
    year: t.Optional(t.Number({ example: 2020 })),
    url: t.Optional(t.String({ example: 'http://www.rottentomatoes.com/m/mulan_2020/' })),
    criticsScore: t.Optional(t.Number({ example: 85 })),
    criticsRating: t.Optional(
      t.UnionEnum(['Rotten', 'Fresh', 'Certified Fresh'], { default: undefined }),
    ),
    audienceScore: t.Optional(t.Number({ example: 65 })),
    audienceRating: t.Optional(t.UnionEnum(['Spilled', 'Upright'], { default: undefined })),
  }),
  getMovieByMovieIdRatingscombinedParams: t.Object({ movieId: t.Number({ example: 337401 }) }),
  getMovieByMovieIdRatingscombinedResponse200: t.Object({
    rt: t.Optional(
      t.Object({
        title: t.Optional(t.String({ example: 'Mulan' })),
        year: t.Optional(t.Number({ example: 2020 })),
        url: t.Optional(t.String({ example: 'http://www.rottentomatoes.com/m/mulan_2020/' })),
        criticsScore: t.Optional(t.Number({ example: 85 })),
        criticsRating: t.Optional(
          t.UnionEnum(['Rotten', 'Fresh', 'Certified Fresh'], { default: undefined }),
        ),
        audienceScore: t.Optional(t.Number({ example: 65 })),
        audienceRating: t.Optional(t.UnionEnum(['Spilled', 'Upright'], { default: undefined })),
      }),
    ),
    imdb: t.Optional(
      t.Object({
        title: t.Optional(t.String({ example: 'I am Legend' })),
        url: t.Optional(t.String({ example: 'https://www.imdb.com/title/tt0480249' })),
        criticsScore: t.Optional(t.Number({ example: 6.5 })),
      }),
    ),
  }),
} as const

export type MovieModel = { [k in keyof typeof MovieModel]: UnwrapSchema<(typeof MovieModel)[k]> }
