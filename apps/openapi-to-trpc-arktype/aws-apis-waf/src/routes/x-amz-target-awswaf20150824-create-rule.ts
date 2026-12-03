import { initTRPC, TRPCError } from '@trpc/server'
import { CreateRuleRequestSchema, CreateRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824CreateRuleRouter = t.router({
  postXAmzTargetAWSWAF20150824CreateRule: t.procedure
    .input(CreateRuleRequestSchema)
    .output(CreateRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
