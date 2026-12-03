import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeAvailabilityMonitorTestInputSchema,
  DescribeAvailabilityMonitorTestOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTest: t.procedure
    .input(DescribeAvailabilityMonitorTestInputSchema)
    .output(DescribeAvailabilityMonitorTestOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
