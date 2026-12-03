import { initTRPC, TRPCError } from '@trpc/server'
import { StartExecutionInputSchema, StartExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsStartExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsStartExecution: t.procedure
    .input(StartExecutionInputSchema)
    .output(StartExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
