import { t, type UnwrapSchema } from 'elysia'

export const CandidatesModel = {
  getCandidatesQuery: t.Object({
    office: t.Optional(t.Array(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined }))),
    candidate_status: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'F', 'N', 'P'], { default: undefined })),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    district: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    year: t.Optional(t.String()),
    state: t.Optional(t.Array(t.String())),
    name: t.Optional(t.Array(t.String())),
    is_active_candidate: t.Optional(t.Boolean()),
    q: t.Optional(t.Array(t.String())),
    federal_funds_flag: t.Optional(t.Boolean()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    candidate_id: t.Optional(t.Array(t.String())),
    min_first_file_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort: t.Optional(t.String({ default: 'name' })),
    has_raised_funds: t.Optional(t.Boolean()),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    incumbent_challenge: t.Optional(
      t.Array(t.UnionEnum(['', 'I', 'C', 'O'], { default: undefined })),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    max_first_file_date: t.Optional(t.Date()),
    party: t.Optional(t.Array(t.String())),
  }),
  getCandidatesSearchQuery: t.Object({
    office: t.Optional(t.Array(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined }))),
    candidate_status: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'F', 'N', 'P'], { default: undefined })),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    district: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    year: t.Optional(t.String()),
    state: t.Optional(t.Array(t.String())),
    name: t.Optional(t.Array(t.String())),
    is_active_candidate: t.Optional(t.Boolean()),
    q: t.Optional(t.Array(t.String())),
    federal_funds_flag: t.Optional(t.Boolean()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    candidate_id: t.Optional(t.Array(t.String())),
    min_first_file_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort: t.Optional(t.String({ default: 'name' })),
    has_raised_funds: t.Optional(t.Boolean()),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    incumbent_challenge: t.Optional(
      t.Array(t.UnionEnum(['', 'I', 'C', 'O'], { default: undefined })),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    max_first_file_date: t.Optional(t.Date()),
    party: t.Optional(t.Array(t.String())),
  }),
  getCandidatesTotalsQuery: t.Object({
    office: t.Optional(t.Array(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined }))),
    min_receipts: t.Optional(t.String()),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    district: t.Optional(t.Array(t.String())),
    max_receipts: t.Optional(t.String()),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    state: t.Optional(t.Array(t.String())),
    max_debts_owed_by_committee: t.Optional(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    min_debts_owed_by_committee: t.Optional(t.String()),
    is_active_candidate: t.Optional(t.Boolean()),
    q: t.Optional(t.Array(t.String())),
    federal_funds_flag: t.Optional(t.Boolean()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    max_cash_on_hand_end_period: t.Optional(t.String()),
    max_disbursements: t.Optional(t.String()),
    candidate_id: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    has_raised_funds: t.Optional(t.Boolean()),
    election_full: t.Optional(t.Boolean({ default: true })),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    min_cash_on_hand_end_period: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: null })),
    party: t.Optional(t.Array(t.String())),
    min_disbursements: t.Optional(t.String()),
  }),
  getCandidatesTotalsAggregatesQuery: t.Object({
    office: t.Optional(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    district: t.Optional(t.Array(t.String())),
    state: t.Optional(t.Array(t.String())),
    min_election_cycle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    is_active_candidate: t.Optional(t.Boolean()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    max_election_cycle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    aggregate_by: t.Optional(
      t.UnionEnum(['office', 'office-state', 'office-state-district', 'office-party'], {
        default: undefined,
      }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    election_full: t.Optional(t.Boolean({ default: true })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.Array(t.String(), { default: ['-election_year'] })),
    party: t.Optional(t.UnionEnum(['', 'DEM', 'REP', 'OTHER'], { default: undefined })),
  }),
  getCandidatesTotalsBy_officeQuery: t.Object({
    office: t.Optional(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_election_cycle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    election_full: t.Optional(t.Boolean({ default: true })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    is_active_candidate: t.Optional(t.Boolean()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    max_election_cycle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getCandidatesTotalsBy_officeBy_partyQuery: t.Object({
    office: t.Optional(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    election_full: t.Optional(t.Boolean({ default: true })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    is_active_candidate: t.Optional(t.Boolean()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
} as const

export type CandidatesModel = {
  [k in keyof typeof CandidatesModel]: UnwrapSchema<(typeof CandidatesModel)[k]>
}
