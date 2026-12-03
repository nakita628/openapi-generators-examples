import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TeamMatchupSchema, TeamSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(type({ 'conference?': 'string' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsFbs: t.procedure
    .input(type({ 'year?': 'number.integer >= 1869' }))
    .output(type(TeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsMatchup: t.procedure
    .input(
      type({
        team1: 'string',
        team2: 'string',
        'minYear?': 'number.integer >= 1869',
        'maxYear?': 'number.integer >= 1869',
      }),
    )
    .output(TeamMatchupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
