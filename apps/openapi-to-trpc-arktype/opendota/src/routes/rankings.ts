import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { RankingsResponseSchema } from '../components'

const t = initTRPC.create()

export const rankingsRouter = t.router({
  getRankings: t.procedure
    .input(type({ hero_id: 'string' }))
    .output(RankingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
