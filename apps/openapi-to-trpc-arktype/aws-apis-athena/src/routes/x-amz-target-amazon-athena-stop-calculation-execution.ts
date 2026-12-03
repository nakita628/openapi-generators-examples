import { initTRPC, TRPCError } from '@trpc/server'
import {
  StopCalculationExecutionRequestSchema,
  StopCalculationExecutionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaStopCalculationExecutionRouter = t.router({
  postXAmzTargetAmazonAthenaStopCalculationExecution: t.procedure
    .input(StopCalculationExecutionRequestSchema)
    .output(StopCalculationExecutionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
