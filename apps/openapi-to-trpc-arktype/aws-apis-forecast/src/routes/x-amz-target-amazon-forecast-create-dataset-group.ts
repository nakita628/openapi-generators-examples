import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDatasetGroupRequestSchema, CreateDatasetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateDatasetGroupRouter = t.router({
  postXAmzTargetAmazonForecastCreateDatasetGroup: t.procedure
    .input(CreateDatasetGroupRequestSchema)
    .output(CreateDatasetGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
