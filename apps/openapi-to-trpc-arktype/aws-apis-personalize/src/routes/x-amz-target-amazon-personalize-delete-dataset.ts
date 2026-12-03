import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDatasetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteDatasetRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteDataset: t.procedure
    .input(DeleteDatasetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
