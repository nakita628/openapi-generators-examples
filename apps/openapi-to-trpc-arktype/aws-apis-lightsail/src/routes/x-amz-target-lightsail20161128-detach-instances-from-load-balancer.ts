import { initTRPC, TRPCError } from '@trpc/server'
import {
  DetachInstancesFromLoadBalancerRequestSchema,
  DetachInstancesFromLoadBalancerResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DetachInstancesFromLoadBalancerRouter = t.router({
  postXAmzTargetLightsail20161128DetachInstancesFromLoadBalancer: t.procedure
    .input(DetachInstancesFromLoadBalancerRequestSchema)
    .output(DetachInstancesFromLoadBalancerResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
