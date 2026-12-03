import { initTRPC, TRPCError } from '@trpc/server'
import { ListRulesRequestSchema, ListRulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListRulesRouter = t.router({
  postXAmzTargetAWSWAF20150824ListRules: t.procedure
    .input(ListRulesRequestSchema)
    .output(ListRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
