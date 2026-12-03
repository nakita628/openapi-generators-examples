import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListAvailableManagedRuleGroupVersionsRequestSchema,
  ListAvailableManagedRuleGroupVersionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersions: t.procedure
    .input(ListAvailableManagedRuleGroupVersionsRequestSchema)
    .output(ListAvailableManagedRuleGroupVersionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
