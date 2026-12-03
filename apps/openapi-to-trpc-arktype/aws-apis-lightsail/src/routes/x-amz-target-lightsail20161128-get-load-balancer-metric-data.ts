import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetLoadBalancerMetricDataRequestSchema,
  GetLoadBalancerMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetLoadBalancerMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetLoadBalancerMetricData: t.procedure
    .input(GetLoadBalancerMetricDataRequestSchema)
    .output(GetLoadBalancerMetricDataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
