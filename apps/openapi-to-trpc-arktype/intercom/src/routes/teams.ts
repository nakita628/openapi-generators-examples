import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TeamListSchema, TeamMetricListSchema, TeamSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure.output(TeamListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsTeamId: t.procedure
    .input(type({ team_id: 'string' }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsTeamIdMetrics: t.procedure
    .input(type({ team_id: 'string', 'idle_threshold?': 'number.integer' }))
    .output(TeamMetricListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
