import { initTRPC, TRPCError } from '@trpc/server'
import { GetRateBasedRuleRequestSchema, GetRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824GetRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824GetRateBasedRule: t.procedure
    .input(GetRateBasedRuleRequestSchema)
    .output(GetRateBasedRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
