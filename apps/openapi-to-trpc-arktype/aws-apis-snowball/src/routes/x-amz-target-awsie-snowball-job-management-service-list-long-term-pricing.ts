import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListLongTermPricingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListLongTermPricingResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
