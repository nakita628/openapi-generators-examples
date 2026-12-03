import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TeamMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMemberships: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'limit?': 'number.integer',
        'offset?': 'string',
        'team?': 'string',
        'user?': 'string',
        'workspace?': 'string',
      }),
    )
    .output(type({ 'data?': type(TeamMembershipCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMembershipsTeamMembershipGid: t.procedure
    .input(
      type({ team_membership_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }),
    )
    .output(type({ 'data?': TeamMembershipCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
