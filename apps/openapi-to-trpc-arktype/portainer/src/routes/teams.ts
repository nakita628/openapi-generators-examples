import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PortainerTeamMembershipSchema,
  PortainerTeamSchema,
  TeamsTeamCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(type({ 'onlyLedTeams?': 'boolean', 'environmentId?': 'number.integer' }))
    .output(type(PortainerTeamSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(TeamsTeamCreatePayloadSchema)
    .output(PortainerTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PortainerTeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsId: t.procedure
    .input(type({ id: 'number.integer', 'Name?': type('string').describe('Name') }))
    .output(PortainerTeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTeamsIdMemberships: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(PortainerTeamMembershipSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
