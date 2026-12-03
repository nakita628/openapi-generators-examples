import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PortainerTeamMembershipSchema,
  TeammembershipsTeamMembershipCreatePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMemberships: t.procedure.output(type(PortainerTeamMembershipSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postTeamMemberships: t.procedure
    .input(TeammembershipsTeamMembershipCreatePayloadSchema)
    .output(PortainerTeamMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamMembershipsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        Role: type('1 | 2').describe(
          'Role for the user inside the team (1 for leader and 2 for regular member)',
        ),
        TeamID: type('number.integer').describe('Team identifier'),
        UserID: type('number.integer').describe('User identifier'),
      }),
    )
    .output(PortainerTeamMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamMembershipsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
