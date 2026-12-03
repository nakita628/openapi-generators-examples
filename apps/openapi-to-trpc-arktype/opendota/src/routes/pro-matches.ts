import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MatchObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const proMatchesRouter = t.router({
  getProMatches: t.procedure
    .input(type({ 'less_than_match_id?': 'number.integer' }))
    .output(type(MatchObjectResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
