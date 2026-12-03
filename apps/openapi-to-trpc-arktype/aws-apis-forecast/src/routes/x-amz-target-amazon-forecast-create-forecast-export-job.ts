import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateForecastExportJobRequestSchema,
  CreateForecastExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateForecastExportJobRouter = t.router({
  postXAmzTargetAmazonForecastCreateForecastExportJob: t.procedure
    .input(CreateForecastExportJobRequestSchema)
    .output(CreateForecastExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
