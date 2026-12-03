import { initTRPC, TRPCError } from '@trpc/server'
import { SignalWorkflowExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceSignalWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceSignalWorkflowExecution: t.procedure
    .input(SignalWorkflowExecutionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
