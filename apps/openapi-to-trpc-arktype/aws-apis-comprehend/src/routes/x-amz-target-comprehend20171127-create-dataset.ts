import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDatasetRequestSchema, CreateDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127CreateDatasetRouter = t.router({
  postXAmzTargetComprehend20171127CreateDataset: t.procedure
    .input(CreateDatasetRequestSchema)
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
