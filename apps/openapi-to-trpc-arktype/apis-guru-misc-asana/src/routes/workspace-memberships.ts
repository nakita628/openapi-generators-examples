import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WorkspaceMembershipResponseSchema } from '../components'

const t = initTRPC.create()

export const workspaceMembershipsRouter = t.router({
  getWorkspaceMembershipsWorkspaceMembershipGid: t.procedure
    .input(
      type({
        workspace_membership_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
      }),
    )
    .output(type({ 'data?': WorkspaceMembershipResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
