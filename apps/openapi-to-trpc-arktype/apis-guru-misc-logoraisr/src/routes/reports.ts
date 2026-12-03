import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReportRequestSchema, ReportResponseSchema, ReportSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure.output(ReportSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postReports: t.procedure
    .input(ReportRequestSchema)
    .output(ReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportNumber: t.procedure
    .input(type({ report_number: 'string' }))
    .output(ReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
