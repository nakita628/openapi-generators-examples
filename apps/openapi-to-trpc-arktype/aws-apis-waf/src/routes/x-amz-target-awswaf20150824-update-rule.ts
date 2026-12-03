import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRuleRequestSchema, UpdateRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824UpdateRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824UpdateRule: t.procedure
    .input(UpdateRuleRequestSchema)
    .output(UpdateRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
