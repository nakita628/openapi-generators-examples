import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeBandwidthRateLimitScheduleInputSchema,
  DescribeBandwidthRateLimitScheduleOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitSchedule: t.procedure
    .input(DescribeBandwidthRateLimitScheduleInputSchema)
    .output(DescribeBandwidthRateLimitScheduleOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
