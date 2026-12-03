import { initTRPC, TRPCError } from '@trpc/server'
import { DeletePredictorBacktestExportJobRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeletePredictorBacktestExportJobRouter = t.router({
  postXAmzTargetAmazonForecastDeletePredictorBacktestExportJob: t.procedure
    .input(DeletePredictorBacktestExportJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
