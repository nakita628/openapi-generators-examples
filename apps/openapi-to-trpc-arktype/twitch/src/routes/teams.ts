import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetChannelTeamsResponseSchema, GetTeamsResponseSchema } from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeamsChannel: t.procedure
    .input(type({ broadcaster_id: 'string' }))
    .output(GetChannelTeamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeams: t.procedure
    .input(type({ 'name?': 'string', 'id?': 'string' }))
    .output(GetTeamsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
