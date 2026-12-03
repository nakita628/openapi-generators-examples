import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetContainerServiceMetricDataRequestSchema,
  GetContainerServiceMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerServiceMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerServiceMetricData: t.procedure
    .input(GetContainerServiceMetricDataRequestSchema)
    .output(GetContainerServiceMetricDataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
