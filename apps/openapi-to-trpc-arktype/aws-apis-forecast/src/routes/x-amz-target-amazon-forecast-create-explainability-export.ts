import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateExplainabilityExportRequestSchema,
  CreateExplainabilityExportResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastCreateExplainabilityExportRouter = t.router({
  postXAmzTargetAmazonForecastCreateExplainabilityExport: t.procedure
    .input(CreateExplainabilityExportRequestSchema)
    .output(CreateExplainabilityExportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
