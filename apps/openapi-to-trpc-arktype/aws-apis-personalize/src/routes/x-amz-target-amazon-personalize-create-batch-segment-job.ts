import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateBatchSegmentJobRequestSchema,
  CreateBatchSegmentJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateBatchSegmentJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateBatchSegmentJob: t.procedure
    .input(CreateBatchSegmentJobRequestSchema)
    .output(CreateBatchSegmentJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
