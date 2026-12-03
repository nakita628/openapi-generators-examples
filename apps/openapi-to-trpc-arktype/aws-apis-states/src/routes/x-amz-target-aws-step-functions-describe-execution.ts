import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeExecutionInputSchema, DescribeExecutionOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeExecution: t.procedure
    .input(DescribeExecutionInputSchema)
    .output(DescribeExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
