import { t, type UnwrapSchema } from 'elysia'
import { MetaSchema, PaginatedMetaSchema, ReportSchema } from '../../components/schemas'

export const ReportsModel = {
  listReportsQuery: t.Object({
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(t.UnionEnum(['pending', 'ready', 'failed', 'expired'], { default: undefined })),
    ),
  }),
  listReportsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listReportsResponse200: t.Object({ data: t.Array(ReportSchema), meta: PaginatedMetaSchema }),
  createReportResponse201: t.Object({ data: ReportSchema, meta: MetaSchema }),
  getReportParams: t.Object({ report_id: t.String() }),
  getReportResponse200: t.Object({ data: ReportSchema, meta: MetaSchema }),
  getReportCsvParams: t.Object({ report_id: t.String() }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
