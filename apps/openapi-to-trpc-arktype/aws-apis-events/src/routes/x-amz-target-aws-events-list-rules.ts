import { initTRPC, TRPCError } from '@trpc/server'
import { ListRulesRequestSchema, ListRulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListRulesRouter = t.router({
  postXAmzTargetAWSEventsListRules: t.procedure
    .input(ListRulesRequestSchema)
    .output(ListRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
