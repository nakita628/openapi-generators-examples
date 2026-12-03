import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDatasetGroupRequestSchema, CreateDatasetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateDatasetGroupRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateDatasetGroup: t.procedure
    .input(CreateDatasetGroupRequestSchema)
    .output(CreateDatasetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
