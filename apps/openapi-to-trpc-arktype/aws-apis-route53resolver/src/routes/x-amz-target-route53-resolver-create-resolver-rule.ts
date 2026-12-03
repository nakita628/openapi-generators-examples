import { initTRPC, TRPCError } from '@trpc/server'
import { CreateResolverRuleRequestSchema, CreateResolverRuleResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateResolverRuleRouter = t.router({
  postXAmzTargetRoute53ResolverCreateResolverRule: t.procedure
    .input(CreateResolverRuleRequestSchema)
    .output(CreateResolverRuleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
