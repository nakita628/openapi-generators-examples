import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDatasetGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteDatasetGroupRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteDatasetGroup: t.procedure
    .input(DeleteDatasetGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
