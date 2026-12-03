import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteForecastExportJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteForecastExportJobRouter = t.router({
  postXAmzTargetAmazonForecastDeleteForecastExportJob: t.procedure
    .input(DeleteForecastExportJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
