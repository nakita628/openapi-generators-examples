import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateLongTermPricingRequestSchema,
  CreateLongTermPricingResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricing: t.procedure
    .input(CreateLongTermPricingRequestSchema)
    .output(CreateLongTermPricingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
