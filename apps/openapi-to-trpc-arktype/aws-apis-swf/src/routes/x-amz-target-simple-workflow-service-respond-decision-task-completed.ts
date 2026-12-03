import { initTRPC, TRPCError } from '@trpc/server'
import { RespondDecisionTaskCompletedInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompletedRouter = t.router({
  postXAmzTargetSimpleWorkflowServiceRespondDecisionTaskCompleted: t.procedure
    .input(RespondDecisionTaskCompletedInputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
