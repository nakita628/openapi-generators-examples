import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartAutomationExecutionRequestSchema,
  StartAutomationExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStartAutomationExecutionRouter = t.router({
  postXAmzTargetAmazonSSMStartAutomationExecution: t.procedure
    .input(StartAutomationExecutionRequestSchema)
    .output(StartAutomationExecutionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
