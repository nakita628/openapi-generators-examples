import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateExplainabilityRequestSchema,
  CreateExplainabilityResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateExplainabilityRouter = t.router({
  postXAmzTargetAmazonForecastCreateExplainability: t.procedure
    .input(CreateExplainabilityRequestSchema)
    .output(CreateExplainabilityResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
