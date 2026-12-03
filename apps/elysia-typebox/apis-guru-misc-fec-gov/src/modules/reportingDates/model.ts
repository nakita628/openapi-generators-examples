import { t, type UnwrapSchema } from 'elysia'
import { OffsetInfoSchema, ReportDateSchema } from '../../components/schemas'

export const ReportingDatesModel = {
  getReportingDatesQuery: t.Object({
    max_update_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    max_due_date: t.Optional(t.Date()),
    min_create_date: t.Optional(t.Date()),
    min_due_date: t.Optional(t.Date()),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_update_date: t.Optional(t.Date()),
    max_create_date: t.Optional(t.Date()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-due_date' })),
    report_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    report_type: t.Optional(t.Array(t.String())),
  }),
  getReportingDatesResponsedefault: t.Object({
    pagination: t.Optional(OffsetInfoSchema),
    results: t.Optional(t.Array(ReportDateSchema)),
  }),
} as const

export type ReportingDatesModel = {
  [k in keyof typeof ReportingDatesModel]: UnwrapSchema<(typeof ReportingDatesModel)[k]>
}
