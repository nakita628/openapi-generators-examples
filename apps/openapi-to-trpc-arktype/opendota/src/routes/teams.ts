import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  TeamHeroesResponseSchema,
  TeamMatchObjectResponseSchema,
  TeamObjectResponseSchema,
  TeamPlayersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(type(TeamObjectResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamId: t.procedure
    .input(type({ team_id: 'number.integer' }))
    .output(TeamObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMatches: t.procedure
    .input(type({ team_id: 'number.integer' }))
    .output(TeamMatchObjectResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdPlayers: t.procedure
    .input(type({ team_id: 'number.integer' }))
    .output(TeamPlayersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdHeroes: t.procedure
    .input(type({ team_id: 'number.integer' }))
    .output(TeamHeroesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
