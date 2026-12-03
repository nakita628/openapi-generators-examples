import { initTRPC, TRPCError } from '@trpc/server'
import { PutRuleRequestSchema, PutRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsPutRuleRouter = t.router({
  postXAmzTargetAWSEventsPutRule: t.procedure
    .input(PutRuleRequestSchema)
    .output(PutRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
