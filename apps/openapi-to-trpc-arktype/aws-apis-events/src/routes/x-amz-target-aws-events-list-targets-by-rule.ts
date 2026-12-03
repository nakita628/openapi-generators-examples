import { initTRPC, TRPCError } from '@trpc/server'
import { ListTargetsByRuleRequestSchema, ListTargetsByRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListTargetsByRuleRouter = t.router({
  postXAmzTargetAWSEventsListTargetsByRule: t.procedure
    .input(ListTargetsByRuleRequestSchema)
    .output(ListTargetsByRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
