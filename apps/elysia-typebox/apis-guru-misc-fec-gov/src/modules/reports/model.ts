import { t, type UnwrapSchema } from 'elysia'

export const ReportsModel = {
  getReportsByEntity_typeParams: t.Object({
    entity_type: t.UnionEnum(['presidential', 'pac-party', 'house-senate', 'ie-only'], {
      default: undefined,
    }),
  }),
  getReportsByEntity_typeQuery: t.Object({
    min_debts_owed_amount: t.Optional(t.String()),
    max_debts_owed_expenditures: t.Optional(t.String()),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    max_cash_on_hand_end_period_amount: t.Optional(t.String()),
    filer_type: t.Optional(t.UnionEnum(['e-file', 'paper'], { default: undefined })),
    max_party_coordinated_expenditures: t.Optional(t.String()),
    q_spender: t.Optional(t.Array(t.String())),
    max_receipt_date: t.Optional(t.Date()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    max_independent_expenditures: t.Optional(t.String()),
    min_party_coordinated_expenditures: t.Optional(t.String()),
    committee_type: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_total_contributions: t.Optional(t.String()),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_cash_on_hand_end_period_amount: t.Optional(t.String()),
    min_receipt_date: t.Optional(t.Date()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    min_independent_expenditures: t.Optional(t.String()),
    q_filer: t.Optional(t.Array(t.String())),
    max_disbursements_amount: t.Optional(t.String()),
    max_total_contributions: t.Optional(t.String()),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    amendment_indicator: t.Optional(
      t.Array(t.UnionEnum(['', 'N', 'A', 'T', 'C', 'M', 'S'], { default: undefined })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    max_receipts_amount: t.Optional(t.String()),
    is_amended: t.Optional(t.Boolean()),
    min_disbursements_amount: t.Optional(t.String()),
    min_receipts_amount: t.Optional(t.String()),
    candidate_id: t.Optional(t.String()),
    beginning_image_number: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.Array(t.String(), { default: ['-coverage_end_date'] })),
    committee_id: t.Optional(t.Array(t.String())),
    report_type: t.Optional(t.Array(t.String())),
    most_recent: t.Optional(t.Boolean()),
  }),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
