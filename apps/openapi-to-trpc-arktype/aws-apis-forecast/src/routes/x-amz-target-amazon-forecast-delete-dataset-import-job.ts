import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDatasetImportJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteDatasetImportJobRouter = t.router({
  postXAmzTargetAmazonForecastDeleteDatasetImportJob: t.procedure
    .input(DeleteDatasetImportJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
