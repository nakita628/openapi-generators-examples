import { initTRPC, TRPCError } from '@trpc/server'
import { DeprecateWorkflowTypeInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceDeprecateWorkflowTypeRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceDeprecateWorkflowType: t.procedure
    .input(DeprecateWorkflowTypeInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
