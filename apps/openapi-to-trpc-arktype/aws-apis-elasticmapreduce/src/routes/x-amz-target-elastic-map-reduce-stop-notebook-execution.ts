import { initTRPC, TRPCError } from '@trpc/server'
import { StopNotebookExecutionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceStopNotebookExecutionRouter = t.router({
  postXAmzTargetElasticMapReduceStopNotebookExecution: t.procedure
    .input(StopNotebookExecutionInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
