import { initTRPC, TRPCError } from '@trpc/server'
import {
  StartChangeRequestExecutionRequestSchema,
  StartChangeRequestExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStartChangeRequestExecutionRouter = t.router({
  postXAmzTargetAmazonSSMStartChangeRequestExecution: t.procedure
    .input(StartChangeRequestExecutionRequestSchema)
    .output(StartChangeRequestExecutionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
