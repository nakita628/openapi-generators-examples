import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RecommendationsSchema } from '../components'

const t = initTRPC.create()

export const recommendationsRouter = t.router({
  getRecommendationsAnime: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(RecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecommendationsManga: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(RecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
