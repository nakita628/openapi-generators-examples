import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteEnvironmentMembershipRequestSchema,
  DeleteEnvironmentMembershipResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembershipRouter =
  t.router({
    postXAmzTargetAWSCloud9WorkspaceManagementServiceDeleteEnvironmentMembership: t.procedure
      .input(DeleteEnvironmentMembershipRequestSchema)
      .output(DeleteEnvironmentMembershipResultSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
