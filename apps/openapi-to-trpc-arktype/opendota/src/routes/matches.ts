import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MatchResponseSchema } from '../components'

const t = initTRPC.create()

export const matchesRouter = t.router({
  getMatchesMatchId: t.procedure
    .input(type({ match_id: 'number.integer' }))
    .output(MatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
