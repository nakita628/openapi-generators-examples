import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OkSchema, TeamUpdatesOfTeamSchema, TeamUpdatesSchema } from '../components'

const t = initTRPC.create()

export const teamRouter = t.router({
  postTeamTeamIdJoin: t.procedure
    .input(type({ teamId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamTeamIdQuit: t.procedure
    .input(type({ teamId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamUpdates: t.procedure
    .input(type({ 'page?': 'number.integer' }))
    .output(TeamUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamUpdatesTeamId: t.procedure
    .input(type({ teamId: 'string', 'page?': 'number.integer' }))
    .output(TeamUpdatesOfTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeamTeamIdPmAll: t.procedure
    .input(type({ teamId: 'string' }))
    .output(OkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
