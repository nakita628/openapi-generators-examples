import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParsedMatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const parsedMatchesRouter = t.router({
  getParsedMatches: t.procedure
    .input(type({ 'less_than_match_id?': 'number.integer' }))
    .output(type(ParsedMatchesResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
