import { t, type UnwrapSchema } from 'elysia'

export const CommitteeModel = {
  getCommitteeByCommittee_idParams: t.Object({ committee_id: t.String() }),
  getCommitteeByCommittee_idQuery: t.Object({
    designation: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'J', 'P', 'U', 'B', 'D'], { default: undefined })),
    ),
    committee_type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['', 'C', 'D', 'E', 'H', 'I', 'N', 'O', 'P', 'Q', 'S', 'U', 'V', 'W', 'X', 'Y', 'Z'],
          { default: undefined },
        ),
      ),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    filing_frequency: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'M', 'N', 'Q', 'T', 'W', '-A', '-T'], { default: undefined })),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    organization_type: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'L', 'M', 'T', 'V', 'W'], { default: undefined })),
    ),
    sort: t.Optional(t.String({ default: 'name' })),
  }),
  getCommitteeByCommittee_idCandidatesParams: t.Object({ committee_id: t.String() }),
  getCommitteeByCommittee_idCandidatesQuery: t.Object({
    office: t.Optional(t.Array(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined }))),
    candidate_status: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'F', 'N', 'P'], { default: undefined })),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    state: t.Optional(t.Array(t.String())),
    district: t.Optional(t.Array(t.String())),
    year: t.Optional(t.String()),
    name: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    federal_funds_flag: t.Optional(t.Boolean()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort: t.Optional(t.String({ default: 'name' })),
    has_raised_funds: t.Optional(t.Boolean()),
    election_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    incumbent_challenge: t.Optional(
      t.Array(t.UnionEnum(['', 'I', 'C', 'O'], { default: undefined })),
    ),
    party: t.Optional(t.Array(t.String())),
  }),
  getCommitteeByCommittee_idCandidatesHistoryParams: t.Object({ committee_id: t.String() }),
  getCommitteeByCommittee_idCandidatesHistoryQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-two_year_period' })),
    election_full: t.Optional(t.Boolean({ default: true })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getCommitteeByCommittee_idCandidatesHistoryByCycleParams: t.Object({
    committee_id: t.String(),
    cycle: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCommitteeByCommittee_idCandidatesHistoryByCycleQuery: t.Object({
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-two_year_period' })),
    election_full: t.Optional(t.Boolean({ default: true })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getCommitteeByCommittee_idFilingsParams: t.Object({ committee_id: t.String() }),
  getCommitteeByCommittee_idFilingsQuery: t.Object({
    office: t.Optional(t.Array(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined }))),
    file_number: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    form_category: t.Optional(t.Array(t.String())),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    district: t.Optional(t.Array(t.String())),
    document_type: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    state: t.Optional(t.Array(t.String())),
    amendment_indicator: t.Optional(
      t.Array(t.UnionEnum(['', 'N', 'A', 'T', 'C', 'M', 'S'], { default: undefined })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    is_amended: t.Optional(t.Boolean()),
    filer_type: t.Optional(t.UnionEnum(['e-file', 'paper'], { default: undefined })),
    max_receipt_date: t.Optional(t.Date()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    primary_general_indicator: t.Optional(t.Array(t.String())),
    request_type: t.Optional(t.Array(t.String())),
    report_year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    form_type: t.Optional(t.Array(t.String())),
    committee_type: t.Optional(t.String()),
    beginning_image_number: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort: t.Optional(t.Array(t.String(), { default: ['-receipt_date'] })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_receipt_date: t.Optional(t.Date()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    q_filer: t.Optional(t.Array(t.String())),
    report_type: t.Optional(t.Array(t.String())),
    party: t.Optional(t.Array(t.String())),
    most_recent: t.Optional(t.Boolean()),
  }),
  getCommitteeByCommittee_idHistoryParams: t.Object({ committee_id: t.String() }),
  getCommitteeByCommittee_idHistoryQuery: t.Object({
    designation: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'J', 'P', 'U', 'B', 'D'], { default: undefined })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_full: t.Optional(t.Boolean({ default: true })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: '-cycle' })),
  }),
  getCommitteeByCommittee_idHistoryByCycleParams: t.Object({
    committee_id: t.String(),
    cycle: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getCommitteeByCommittee_idHistoryByCycleQuery: t.Object({
    designation: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'J', 'P', 'U', 'B', 'D'], { default: undefined })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    election_full: t.Optional(t.Boolean({ default: true })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: '-cycle' })),
  }),
  getCommitteeByCommittee_idReportsParams: t.Object({ committee_id: t.String() }),
  getCommitteeByCommittee_idReportsQuery: t.Object({
    min_debts_owed_amount: t.Optional(t.String()),
    max_disbursements_amount: t.Optional(t.String()),
    max_total_contributions: t.Optional(t.String()),
    max_debts_owed_expenditures: t.Optional(t.String()),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    year: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    max_receipts_amount: t.Optional(t.String()),
    max_cash_on_hand_end_period_amount: t.Optional(t.String()),
    is_amended: t.Optional(t.Boolean()),
    min_disbursements_amount: t.Optional(t.String()),
    max_party_coordinated_expenditures: t.Optional(t.String()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    max_independent_expenditures: t.Optional(t.String()),
    min_receipts_amount: t.Optional(t.String()),
    min_party_coordinated_expenditures: t.Optional(t.String()),
    candidate_id: t.Optional(t.String()),
    beginning_image_number: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    type: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.Array(t.String(), { default: ['-coverage_end_date'] })),
    min_total_contributions: t.Optional(t.String()),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_cash_on_hand_end_period_amount: t.Optional(t.String()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    min_independent_expenditures: t.Optional(t.String()),
    report_type: t.Optional(t.Array(t.String())),
  }),
  getCommitteeByCommittee_idTotalsParams: t.Object({ committee_id: t.String() }),
  getCommitteeByCommittee_idTotalsQuery: t.Object({
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-cycle' })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
} as const

export type CommitteeModel = {
  [k in keyof typeof CommitteeModel]: UnwrapSchema<(typeof CommitteeModel)[k]>
}
