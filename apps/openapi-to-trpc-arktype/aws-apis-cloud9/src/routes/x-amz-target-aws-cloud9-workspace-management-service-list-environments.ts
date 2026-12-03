import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListEnvironmentsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironmentsRouter = t.router({
  postXAmzTargetAWSCloud9WorkspaceManagementServiceListEnvironments: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListEnvironmentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
