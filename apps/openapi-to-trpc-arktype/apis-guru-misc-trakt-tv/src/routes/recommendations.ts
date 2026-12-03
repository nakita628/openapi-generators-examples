import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsMovies: t.procedure
    .input(
      type({ 'ignore_collected?': "'true' | 'false'", 'ignore_watchlisted?': "'true' | 'false'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsMoviesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecommendationsShows: t.procedure
    .input(
      type({ 'ignore_collected?': "'true' | 'false'", 'ignore_watchlisted?': "'true' | 'false'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecommendationsShowsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
