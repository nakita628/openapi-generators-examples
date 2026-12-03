import { t, type UnwrapSchema } from 'elysia'

export const PresidentialModel = {
  getPresidentialContributionsBy_candidateQuery: t.Object({
    contributor_state: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: '-net_receipts' })),
  }),
  getPresidentialContributionsBy_sizeQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    size: t.Optional(t.Array(t.UnionEnum([0, 200, 500, 1000, 2000], { default: undefined }))),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: 'size' })),
  }),
  getPresidentialContributionsBy_stateQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: '-contribution_receipt_amount' })),
  }),
  getPresidentialCoverage_end_dateQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: 'candidate_id' })),
  }),
  getPresidentialFinancial_summaryQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: '-net_receipts' })),
  }),
} as const

export type PresidentialModel = {
  [k in keyof typeof PresidentialModel]: UnwrapSchema<(typeof PresidentialModel)[k]>
}
