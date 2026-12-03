import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteResolverRuleRequestSchema, DeleteResolverRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteResolverRule: t.procedure
    .input(DeleteResolverRuleRequestSchema)
    .output(DeleteResolverRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
