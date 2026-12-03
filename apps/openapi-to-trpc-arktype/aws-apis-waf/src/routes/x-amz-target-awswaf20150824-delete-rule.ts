import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteRuleRequestSchema, DeleteRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824DeleteRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824DeleteRule: t.procedure
    .input(DeleteRuleRequestSchema)
    .output(DeleteRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
