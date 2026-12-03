import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetReportCsvResponseSchema,
  MetaSchema,
  PaginatedMetaSchema,
  ReportCreateSchema,
  ReportSchema,
  ReportStatusQueryEnumSchema,
} from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReports: t.procedure
    .input(
      type({
        'after?': 'string',
        'per_page?': 'number.integer <= 200',
        'order_by?': 'string',
        'status?': type(ReportStatusQueryEnumSchema).array(),
      }),
    )
    .output(type({ data: type(ReportSchema).array(), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReports: t.procedure
    .input(ReportCreateSchema)
    .output(type({ data: ReportSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportId: t.procedure
    .input(type({ report_id: 'string' }))
    .output(type({ data: ReportSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportsReportIdDownloadUrl: t.procedure
    .input(type({ report_id: 'string' }))
    .output(GetReportCsvResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
