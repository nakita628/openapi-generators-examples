import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAutomationExecutionRequestSchema,
  GetAutomationExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMGetAutomationExecutionRouter = t.router({
  postXAmzTargetAmazonSSMGetAutomationExecution: t.procedure
    .input(GetAutomationExecutionRequestSchema)
    .output(GetAutomationExecutionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
