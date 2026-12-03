import { t, type UnwrapSchema } from 'elysia'
import { ReportModelGetSchema } from '../../components/schemas'

export const ReportsModel = {
  get_reports_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_reports_resourceResponse200: t.Array(ReportModelGetSchema),
  post_reports_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_report_resourceParams: t.Object({ report_id: t.String() }),
  get_report_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_report_resourceParams: t.Object({ report_id: t.String() }),
  patch_report_resourceParams: t.Object({ report_id: t.String() }),
  patch_report_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  post_generate_report_id_resourceParams: t.Object({ report_id: t.String() }),
  post_generate_report_id_resourceQuery: t.Object({
    delivery_method: t.UnionEnum(['download', 'email'], { default: undefined }),
    email: t.Optional(t.String()),
    start_date: t.Optional(t.Date()),
    end_date: t.Optional(t.Date()),
  }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
