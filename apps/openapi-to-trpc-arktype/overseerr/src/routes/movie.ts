import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MovieDetailsSchema, MovieResultSchema } from '../components'

const t = initTRPC.create()

export const movieRouter = t.router({
  getMovieMovieId: t.procedure
    .input(type({ movieId: 'number', 'language?': 'string' }))
    .output(MovieDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRecommendations: t.procedure
    .input(type({ movieId: 'number', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdSimilar: t.procedure
    .input(type({ movieId: 'number', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRatings: t.procedure
    .input(type({ movieId: 'number' }))
    .output(
      type({
        'title?': 'string',
        'year?': 'number',
        'url?': 'string',
        'criticsScore?': 'number',
        'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
        'audienceScore?': 'number',
        'audienceRating?': "'Spilled' | 'Upright'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMovieMovieIdRatingscombined: t.procedure
    .input(type({ movieId: 'number' }))
    .output(
      type({
        'rt?': type({
          'title?': 'string',
          'year?': 'number',
          'url?': 'string',
          'criticsScore?': 'number',
          'criticsRating?': "'Rotten' | 'Fresh' | 'Certified Fresh'",
          'audienceScore?': 'number',
          'audienceRating?': "'Spilled' | 'Upright'",
        }),
        'imdb?': type({ 'title?': 'string', 'url?': 'string', 'criticsScore?': 'number' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
