import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRateBasedRuleRequestSchema, CreateRateBasedRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128CreateRateBasedRuleRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128CreateRateBasedRule: t.procedure
    .input(CreateRateBasedRuleRequestSchema)
    .output(CreateRateBasedRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
