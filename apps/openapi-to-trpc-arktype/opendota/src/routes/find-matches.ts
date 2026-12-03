import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const findMatchesRouter = t.router({
  getFindMatches: t.procedure
    .input(type({ 'teamA?': 'number.integer[]', 'teamB?': 'number.integer[]' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
