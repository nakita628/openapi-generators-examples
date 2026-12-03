import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NextPageSchema, TeamMembershipCompactSchema } from '../components'

const t = initTRPC.create()

export const teamMembershipsRouter = t.router({
  getTeamMembershipsTeamMembershipGid: t.procedure
    .input(
      type({
        team_membership_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'is_admin' | 'is_guest' | 'is_limited_access' | 'team' | 'team.name' | 'user' | 'user.name'",
        ).array(),
      }),
    )
    .output(type({ 'data?': TeamMembershipCompactSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamMemberships: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'team?': 'string',
        'user?': 'string',
        'workspace?': 'string',
        'opt_fields?': type(
          "'is_admin' | 'is_guest' | 'is_limited_access' | 'offset' | 'path' | 'team' | 'team.name' | 'uri' | 'user' | 'user.name'",
        ).array(),
      }),
    )
    .output(
      type({ 'data?': type(TeamMembershipCompactSchema).array(), 'next_page?': NextPageSchema }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
