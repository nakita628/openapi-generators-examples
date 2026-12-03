import { initTRPC, TRPCError } from '@trpc/server'
import { GetComplianceSummaryByConfigRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceGetComplianceSummaryByConfigRule: t.procedure
    .output(GetComplianceSummaryByConfigRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
