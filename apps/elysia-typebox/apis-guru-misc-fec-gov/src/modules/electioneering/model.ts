import { t, type UnwrapSchema } from 'elysia'

export const ElectioneeringModel = {
  getElectioneeringQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    max_amount: t.Optional(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    min_date: t.Optional(t.Date()),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_amount: t.Optional(t.String()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    description: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: null })),
    report_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    last_index: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: null }),
    ),
    max_date: t.Optional(t.Date()),
  }),
  getElectioneeringAggregatesQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getElectioneeringBy_candidateQuery: t.Object({
    office: t.Optional(t.UnionEnum(['house', 'senate', 'president'], { default: undefined })),
    candidate_id: t.Optional(t.Array(t.String())),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    district: t.Optional(t.String()),
    state: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_full: t.Optional(t.Boolean({ default: true })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getElectioneeringTotalsBy_candidateQuery: t.Object({
    candidate_id: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_full: t.Optional(t.Boolean({ default: true })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
} as const

export type ElectioneeringModel = {
  [k in keyof typeof ElectioneeringModel]: UnwrapSchema<(typeof ElectioneeringModel)[k]>
}
