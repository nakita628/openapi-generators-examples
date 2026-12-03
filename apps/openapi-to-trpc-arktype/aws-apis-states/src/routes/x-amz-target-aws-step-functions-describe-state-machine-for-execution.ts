import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeStateMachineForExecutionInputSchema,
  DescribeStateMachineForExecutionOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsDescribeStateMachineForExecutionRouter = t.router({
  postXAmzTargetAWSStepFunctionsDescribeStateMachineForExecution: t.procedure
    .input(DescribeStateMachineForExecutionInputSchema)
    .output(DescribeStateMachineForExecutionOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
