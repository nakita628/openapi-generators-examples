import { t, type UnwrapSchema } from 'elysia'

export const OperationsLogModel = {
  getOperationsLogQuery: t.Object({
    max_coverage_end_date: t.Optional(t.Date()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    amendment_indicator: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    max_receipt_date: t.Optional(t.Date()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    min_transaction_data_complete_date: t.Optional(t.Date()),
    form_type: t.Optional(t.Array(t.String())),
    max_transaction_data_complete_date: t.Optional(t.Date()),
    beginning_image_number: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_coverage_end_date: t.Optional(t.Date()),
    sort: t.Optional(t.Array(t.String(), { default: ['-report_year'] })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_receipt_date: t.Optional(t.Date()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    candidate_committee_id: t.Optional(t.Array(t.String())),
    report_type: t.Optional(t.Array(t.String())),
    report_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    status_num: t.Optional(t.Array(t.UnionEnum(['0', '1'], { default: undefined }))),
  }),
} as const

export type OperationsLogModel = {
  [k in keyof typeof OperationsLogModel]: UnwrapSchema<(typeof OperationsLogModel)[k]>
}
