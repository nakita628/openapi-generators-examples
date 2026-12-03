import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLoadBalancerRequestSchema, DeleteLoadBalancerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128DeleteLoadBalancer: t.procedure
    .input(DeleteLoadBalancerRequestSchema)
    .output(DeleteLoadBalancerResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
