import { t, type UnwrapSchema } from 'elysia'

export const TotalsModel = {
  getTotalsBy_entityQuery: t.Object({
    cycle: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: 'end_date' })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getTotalsByEntity_typeParams: t.Object({
    entity_type: t.UnionEnum(
      ['presidential', 'pac', 'party', 'pac-party', 'house-senate', 'ie-only'],
      { default: undefined },
    ),
  }),
  getTotalsByEntity_typeQuery: t.Object({
    max_first_f1_date: t.Optional(t.Date()),
    min_receipts: t.Optional(t.String()),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    filing_frequency: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'], { default: undefined })),
    ),
    max_receipts: t.Optional(t.String()),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    min_last_debts_owed_by_committee: t.Optional(t.String()),
    max_last_cash_on_hand_end_period: t.Optional(t.String()),
    treasurer_name: t.Optional(t.Array(t.String())),
    sponsor_candidate_id: t.Optional(t.Array(t.String())),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    max_disbursements: t.Optional(t.String()),
    committee_state: t.Optional(t.Array(t.String())),
    committee_type: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    max_last_debts_owed_by_committee: t.Optional(t.String()),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    committee_designation: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    min_first_f1_date: t.Optional(t.Date()),
    organization_type: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'L', 'M', 'T', 'V', 'W'], { default: undefined })),
    ),
    sort: t.Optional(t.String({ default: '-cycle' })),
    min_disbursements: t.Optional(t.String()),
    min_last_cash_on_hand_end_period: t.Optional(t.String()),
  }),
} as const

export type TotalsModel = { [k in keyof typeof TotalsModel]: UnwrapSchema<(typeof TotalsModel)[k]> }
