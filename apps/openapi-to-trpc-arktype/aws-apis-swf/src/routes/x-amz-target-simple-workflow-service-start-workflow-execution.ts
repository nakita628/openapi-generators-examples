import { initTRPC, TRPCError } from '@trpc/server'
import { RunSchema, StartWorkflowExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceStartWorkflowExecutionRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceStartWorkflowExecution: t.procedure
    .input(StartWorkflowExecutionInputSchema)
    .output(RunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
