import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeManagedRuleGroupRequestSchema,
  DescribeManagedRuleGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729DescribeManagedRuleGroupRouter = t.router({
  postXAmzTargetAWSWAF20190729DescribeManagedRuleGroup: t.procedure
    .input(DescribeManagedRuleGroupRequestSchema)
    .output(DescribeManagedRuleGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
