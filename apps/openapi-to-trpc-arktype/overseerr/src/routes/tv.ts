import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SeasonSchema, TvDetailsSchema, TvResultSchema } from '../components'

const t = initTRPC.create()

export const tvRouter = t.router({
  getTvTvId: t.procedure
    .input(type({ tvId: 'number', 'language?': 'string' }))
    .output(TvDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdSeasonSeasonId: t.procedure
    .input(type({ tvId: 'number', seasonId: 'number', 'language?': 'string' }))
    .output(SeasonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdRecommendations: t.procedure
    .input(type({ tvId: 'number', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(TvResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdSimilar: t.procedure
    .input(type({ tvId: 'number', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(TvResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTvTvIdRatings: t.procedure
    .input(type({ tvId: 'number' }))
    .output(
      type({
        'title?': 'string',
        'year?': 'number',
        'url?': 'string',
        'criticsScore?': 'number',
        'criticsRating?': "'Rotten' | 'Fresh'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
