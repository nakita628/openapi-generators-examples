import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateBatchInferenceJobRequestSchema,
  CreateBatchInferenceJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateBatchInferenceJobRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateBatchInferenceJob: t.procedure
    .input(CreateBatchInferenceJobRequestSchema)
    .output(CreateBatchInferenceJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
