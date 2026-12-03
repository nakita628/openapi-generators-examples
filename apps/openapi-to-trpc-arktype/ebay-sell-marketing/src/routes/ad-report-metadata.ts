import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReportMetadataSchema, ReportMetadatasSchema } from '../components'

const t = initTRPC.create()

export const adReportMetadataRouter = t.router({
  getAdReportMetadata: t.procedure.output(ReportMetadatasSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdReportMetadataReportType: t.procedure
    .input(type({ report_type: 'string' }))
    .output(ReportMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
