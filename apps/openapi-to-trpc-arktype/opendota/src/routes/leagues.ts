import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LeagueObjectResponseSchema,
  MatchObjectResponseSchema,
  TeamObjectResponseSchema,
} from '../components'

const t = initTRPC.create()

export const leaguesRouter = t.router({
  getLeagues: t.procedure.output(type(LeagueObjectResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLeaguesLeagueId: t.procedure
    .input(type({ league_id: 'number.integer' }))
    .output(type(LeagueObjectResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdMatches: t.procedure
    .input(type({ league_id: 'number.integer' }))
    .output(MatchObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdMatchIds: t.procedure
    .input(type({ league_id: 'number.integer' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeaguesLeagueIdTeams: t.procedure
    .input(type({ league_id: 'number.integer' }))
    .output(TeamObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
