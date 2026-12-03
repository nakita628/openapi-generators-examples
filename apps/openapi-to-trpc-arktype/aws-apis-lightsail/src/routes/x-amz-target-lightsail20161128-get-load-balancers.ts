import { initTRPC, TRPCError } from '@trpc/server'
import { GetLoadBalancersRequestSchema, GetLoadBalancersResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancersRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancers: t.procedure
    .input(GetLoadBalancersRequestSchema)
    .output(GetLoadBalancersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
