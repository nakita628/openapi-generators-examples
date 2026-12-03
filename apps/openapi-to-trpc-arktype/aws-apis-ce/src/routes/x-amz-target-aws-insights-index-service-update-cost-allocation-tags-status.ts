import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateCostAllocationTagsStatusRequestSchema,
  UpdateCostAllocationTagsStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatus: t.procedure
    .input(UpdateCostAllocationTagsStatusRequestSchema)
    .output(UpdateCostAllocationTagsStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
