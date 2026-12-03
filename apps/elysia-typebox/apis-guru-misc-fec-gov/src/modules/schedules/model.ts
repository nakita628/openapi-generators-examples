import { t, type UnwrapSchema } from 'elysia'
import { CommitteeHistorySchema, OffsetInfoSchema } from '../../components/schemas'

export const SchedulesModel = {
  getSchedulesSchedule_aQuery: t.Object({
    max_load_date: t.Optional(t.Date()),
    max_amount: t.Optional(t.String()),
    max_image_number: t.Optional(t.String()),
    contributor_occupation: t.Optional(t.Array(t.String())),
    recipient_committee_designation: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'J', 'P', 'U', 'B', 'D'], { default: undefined })),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    is_individual: t.Optional(t.Boolean({ default: null })),
    line_number: t.Optional(t.String()),
    contributor_type: t.Optional(
      t.Array(t.UnionEnum(['individual', 'committee'], { default: undefined })),
    ),
    recipient_committee_type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['', 'C', 'D', 'E', 'H', 'I', 'N', 'O', 'P', 'Q', 'S', 'U', 'V', 'W', 'X', 'Y', 'Z'],
          { default: undefined },
        ),
      ),
    ),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    contributor_zip: t.Optional(t.Array(t.String())),
    contributor_city: t.Optional(t.Array(t.String())),
    last_index: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: null }),
    ),
    last_contribution_receipt_amount: t.Optional(t.Number({ format: 'float', default: null })),
    contributor_id: t.Optional(t.Array(t.String())),
    recipient_committee_org_type: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'L', 'M', 'T', 'V', 'W'], { default: undefined })),
    ),
    contributor_state: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: '-contribution_receipt_date' })),
    two_year_transaction_period: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    min_date: t.Optional(t.Date()),
    committee_id: t.Optional(t.Array(t.String())),
    contributor_employer: t.Optional(t.Array(t.String())),
    min_load_date: t.Optional(t.Date()),
    api_key: t.String({ default: 'DEMO_KEY' }),
    last_contribution_receipt_date: t.Optional(t.Date({ default: null })),
    min_image_number: t.Optional(t.String()),
    contributor_name: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    image_number: t.Optional(t.Array(t.String())),
    min_amount: t.Optional(t.String()),
    max_date: t.Optional(t.Date()),
  }),
  getSchedulesSchedule_aBy_employerQuery: t.Object({
    employer: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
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
  getSchedulesSchedule_aBy_occupationQuery: t.Object({
    occupation: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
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
  getSchedulesSchedule_aBy_sizeQuery: t.Object({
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
    size: t.Optional(t.Array(t.UnionEnum([0, 200, 500, 1000, 2000], { default: undefined }))),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getSchedulesSchedule_aBy_sizeBy_candidateQuery: t.Object({
    candidate_id: t.Array(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    cycle: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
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
    sort: t.Optional(t.String({ default: null })),
  }),
  getSchedulesSchedule_aBy_stateQuery: t.Object({
    hide_null: t.Optional(t.Boolean({ default: false })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    state: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: '-total' })),
  }),
  getSchedulesSchedule_aBy_stateBy_candidateQuery: t.Object({
    candidate_id: t.Array(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    cycle: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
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
    sort: t.Optional(t.String({ default: null })),
  }),
  getSchedulesSchedule_aBy_stateBy_candidateTotalsQuery: t.Object({
    candidate_id: t.Array(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    cycle: t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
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
    sort: t.Optional(t.String({ default: null })),
  }),
  getSchedulesSchedule_aBy_stateTotalsQuery: t.Object({
    committee_type: t.Optional(t.Array(t.String())),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    state: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: 'cycle' })),
  }),
  getSchedulesSchedule_aBy_zipQuery: t.Object({
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    zip: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    state: t.Optional(t.Array(t.String())),
    committee_id: t.Optional(t.Array(t.String())),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getSchedulesSchedule_aEfileQuery: t.Object({
    max_amount: t.Optional(t.String()),
    contributor_occupation: t.Optional(t.Array(t.String())),
    max_image_number: t.Optional(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    line_number: t.Optional(t.String()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    contributor_city: t.Optional(t.Array(t.String())),
    contributor_state: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort: t.Optional(t.String({ default: '-contribution_receipt_date' })),
    committee_id: t.Optional(t.Array(t.String())),
    min_date: t.Optional(t.Date()),
    contributor_employer: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    contributor_name: t.Optional(t.Array(t.String())),
    min_image_number: t.Optional(t.String()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    image_number: t.Optional(t.Array(t.String())),
    min_amount: t.Optional(t.String()),
    max_date: t.Optional(t.Date()),
  }),
  getSchedulesSchedule_aBySub_idParams: t.Object({ sub_id: t.String() }),
  getSchedulesSchedule_aBySub_idQuery: t.Object({
    max_load_date: t.Optional(t.Date()),
    max_amount: t.Optional(t.String()),
    max_image_number: t.Optional(t.String()),
    contributor_occupation: t.Optional(t.Array(t.String())),
    recipient_committee_designation: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'J', 'P', 'U', 'B', 'D'], { default: undefined })),
    ),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    is_individual: t.Optional(t.Boolean({ default: null })),
    line_number: t.Optional(t.String()),
    contributor_type: t.Optional(
      t.Array(t.UnionEnum(['individual', 'committee'], { default: undefined })),
    ),
    recipient_committee_type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['', 'C', 'D', 'E', 'H', 'I', 'N', 'O', 'P', 'Q', 'S', 'U', 'V', 'W', 'X', 'Y', 'Z'],
          { default: undefined },
        ),
      ),
    ),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    contributor_zip: t.Optional(t.Array(t.String())),
    contributor_city: t.Optional(t.Array(t.String())),
    last_index: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: null }),
    ),
    last_contribution_receipt_amount: t.Optional(t.Number({ format: 'float', default: null })),
    contributor_id: t.Optional(t.Array(t.String())),
    recipient_committee_org_type: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'L', 'M', 'T', 'V', 'W'], { default: undefined })),
    ),
    contributor_state: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: '-contribution_receipt_date' })),
    two_year_transaction_period: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    min_date: t.Optional(t.Date()),
    committee_id: t.Optional(t.Array(t.String())),
    contributor_employer: t.Optional(t.Array(t.String())),
    min_load_date: t.Optional(t.Date()),
    api_key: t.String({ default: 'DEMO_KEY' }),
    last_contribution_receipt_date: t.Optional(t.Date({ default: null })),
    min_image_number: t.Optional(t.String()),
    contributor_name: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    image_number: t.Optional(t.Array(t.String())),
    min_amount: t.Optional(t.String()),
    max_date: t.Optional(t.Date()),
  }),
  getSchedulesSchedule_bQuery: t.Object({
    disbursement_description: t.Optional(t.Array(t.String())),
    max_amount: t.Optional(t.String()),
    max_image_number: t.Optional(t.String()),
    image_number: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    last_disbursement_date: t.Optional(t.Date({ default: null })),
    line_number: t.Optional(t.String()),
    spender_committee_designation: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'J', 'P', 'U', 'B', 'D'], { default: undefined })),
    ),
    last_disbursement_amount: t.Optional(t.Number({ format: 'float', default: null })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    last_index: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: null }),
    ),
    spender_committee_type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['', 'C', 'D', 'E', 'H', 'I', 'N', 'O', 'P', 'Q', 'S', 'U', 'V', 'W', 'X', 'Y', 'Z'],
          { default: undefined },
        ),
      ),
    ),
    sort: t.Optional(t.String({ default: '-disbursement_date' })),
    two_year_transaction_period: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    min_date: t.Optional(t.Date()),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    disbursement_purpose_category: t.Optional(t.Array(t.String())),
    recipient_name: t.Optional(t.Array(t.String())),
    recipient_state: t.Optional(t.Array(t.String())),
    recipient_city: t.Optional(t.Array(t.String())),
    min_image_number: t.Optional(t.String()),
    spender_committee_org_type: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'L', 'M', 'T', 'V', 'W'], { default: undefined })),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    recipient_committee_id: t.Optional(t.Array(t.String())),
    min_amount: t.Optional(t.String()),
    max_date: t.Optional(t.Date()),
  }),
  getSchedulesSchedule_bBy_purposeQuery: t.Object({
    purpose: t.Optional(t.Array(t.String())),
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
  getSchedulesSchedule_bBy_recipientQuery: t.Object({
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
    recipient_name: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getSchedulesSchedule_bBy_recipient_idQuery: t.Object({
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
    recipient_id: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: null })),
  }),
  getSchedulesSchedule_bEfileQuery: t.Object({
    disbursement_description: t.Optional(t.Array(t.String())),
    max_amount: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: '-disbursement_date' })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    committee_id: t.Optional(t.Array(t.String())),
    min_date: t.Optional(t.Date({ default: null })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    recipient_state: t.Optional(t.Array(t.String())),
    recipient_city: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    image_number: t.Optional(t.Array(t.String())),
    min_amount: t.Optional(t.String()),
    max_date: t.Optional(t.Date({ default: null })),
  }),
  getSchedulesSchedule_bBySub_idParams: t.Object({ sub_id: t.String() }),
  getSchedulesSchedule_bBySub_idQuery: t.Object({
    disbursement_description: t.Optional(t.Array(t.String())),
    max_amount: t.Optional(t.String()),
    max_image_number: t.Optional(t.String()),
    image_number: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    last_disbursement_date: t.Optional(t.Date({ default: null })),
    line_number: t.Optional(t.String()),
    spender_committee_designation: t.Optional(
      t.Array(t.UnionEnum(['', 'A', 'J', 'P', 'U', 'B', 'D'], { default: undefined })),
    ),
    last_disbursement_amount: t.Optional(t.Number({ format: 'float', default: null })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    last_index: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: null }),
    ),
    spender_committee_type: t.Optional(
      t.Array(
        t.UnionEnum(
          ['', 'C', 'D', 'E', 'H', 'I', 'N', 'O', 'P', 'Q', 'S', 'U', 'V', 'W', 'X', 'Y', 'Z'],
          { default: undefined },
        ),
      ),
    ),
    sort: t.Optional(t.String({ default: '-disbursement_date' })),
    two_year_transaction_period: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    min_date: t.Optional(t.Date()),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    disbursement_purpose_category: t.Optional(t.Array(t.String())),
    recipient_name: t.Optional(t.Array(t.String())),
    recipient_state: t.Optional(t.Array(t.String())),
    recipient_city: t.Optional(t.Array(t.String())),
    min_image_number: t.Optional(t.String()),
    spender_committee_org_type: t.Optional(
      t.Array(t.UnionEnum(['', 'C', 'L', 'M', 'T', 'V', 'W'], { default: undefined })),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    recipient_committee_id: t.Optional(t.Array(t.String())),
    min_amount: t.Optional(t.String()),
    max_date: t.Optional(t.Date()),
  }),
  getSchedulesSchedule_cQuery: t.Object({
    min_incurred_date: t.Optional(t.Date({ default: null })),
    candidate_name: t.Optional(t.Array(t.String())),
    max_amount: t.Optional(t.String()),
    max_image_number: t.Optional(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: true })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    line_number: t.Optional(t.String()),
    max_incurred_date: t.Optional(t.Date({ default: null })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    last_index: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: null }),
    ),
    loan_source_name: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    sort: t.Optional(t.String({ default: '-incurred_date' })),
    max_payment_to_date: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    min_payment_to_date: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_image_number: t.Optional(t.String()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    image_number: t.Optional(t.Array(t.String())),
    min_amount: t.Optional(t.String()),
  }),
  getSchedulesSchedule_cResponsedefault: t.Object({
    pagination: t.Optional(OffsetInfoSchema),
    results: t.Optional(
      t.Array(
        t.Object({
          action_code: t.Optional(t.Union([t.String(), t.Null()])),
          action_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_id: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              t.Null(),
            ]),
          ),
          candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_name: t.Optional(
            t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
          ),
          candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_district: t.Optional(
            t.Union([
              t.String({
                description:
                  'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
              }),
              t.Null(),
            ]),
          ),
          candidate_office_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
          committee: t.Optional(CommitteeHistorySchema),
          committee_id: t.Optional(
            t.Union([
              t.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              t.Null(),
            ]),
          ),
          cycle: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          due_date_terms: t.Optional(t.Union([t.String(), t.Null()])),
          election_type: t.Optional(t.Union([t.String(), t.Null()])),
          election_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          entity_type: t.Optional(t.Union([t.String(), t.Null()])),
          entity_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          fec_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          fec_election_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          fec_election_type_year: t.Optional(t.Union([t.String(), t.Null()])),
          file_number: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          filing_form: t.Optional(t.Union([t.String(), t.Null()])),
          image_number: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
              }),
              t.Null(),
            ]),
          ),
          incurred_date: t.Optional(t.Union([t.Date(), t.Null()])),
          interest_rate_terms: t.Optional(t.Union([t.String(), t.Null()])),
          line_number: t.Optional(t.Union([t.String(), t.Null()])),
          link_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          load_date: t.Optional(t.Union([t.Date(), t.Null()])),
          loan_balance: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          loan_source_city: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_name: t.Optional(
            t.Union([
              t.String({
                description:
                  'Source of the loan (i.e., bank loan, brokerage account, credit card, home equity line of credit,               other line of credit, or personal funds of the candidate',
              }),
              t.Null(),
            ]),
          ),
          loan_source_prefix: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_state: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_street_1: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_street_2: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_suffix: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_zip: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          memo_code: t.Optional(t.Union([t.String(), t.Null()])),
          memo_text: t.Optional(t.Union([t.String(), t.Null()])),
          original_loan_amount: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          original_sub_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          payment_to_date: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          pdf_url: t.Optional(t.String()),
          personally_funded: t.Optional(t.Union([t.String(), t.Null()])),
          report_type: t.Optional(
            t.Union([
              t.String({
                description:
                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
              }),
              t.Null(),
            ]),
          ),
          report_year: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
              }),
              t.Null(),
            ]),
          ),
          schedule_a_line_number: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
          schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          secured_ind: t.Optional(t.Union([t.String(), t.Null()])),
          sub_id: t.Optional(t.String()),
          transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
    ),
  }),
  getSchedulesSchedule_cBySub_idParams: t.Object({ sub_id: t.String() }),
  getSchedulesSchedule_cBySub_idQuery: t.Object({
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: null })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getSchedulesSchedule_cBySub_idResponsedefault: t.Object({
    pagination: t.Optional(OffsetInfoSchema),
    results: t.Optional(
      t.Array(
        t.Object({
          action_code: t.Optional(t.Union([t.String(), t.Null()])),
          action_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_id: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              t.Null(),
            ]),
          ),
          candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_name: t.Optional(
            t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
          ),
          candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_district: t.Optional(
            t.Union([
              t.String({
                description:
                  'Two-digit US House distirict of the office the candidate is running for. Presidential, Senate and House at-large candidates will have District 00.',
              }),
              t.Null(),
            ]),
          ),
          candidate_office_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
          committee: t.Optional(CommitteeHistorySchema),
          committee_id: t.Optional(
            t.Union([
              t.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              t.Null(),
            ]),
          ),
          cycle: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          due_date_terms: t.Optional(t.Union([t.String(), t.Null()])),
          election_type: t.Optional(t.Union([t.String(), t.Null()])),
          election_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          entity_type: t.Optional(t.Union([t.String(), t.Null()])),
          entity_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          fec_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          fec_election_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          fec_election_type_year: t.Optional(t.Union([t.String(), t.Null()])),
          file_number: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          filing_form: t.Optional(t.Union([t.String(), t.Null()])),
          image_number: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
              }),
              t.Null(),
            ]),
          ),
          incurred_date: t.Optional(t.Union([t.Date(), t.Null()])),
          interest_rate_terms: t.Optional(t.Union([t.String(), t.Null()])),
          line_number: t.Optional(t.Union([t.String(), t.Null()])),
          link_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          load_date: t.Optional(t.Union([t.Date(), t.Null()])),
          loan_balance: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          loan_source_city: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_name: t.Optional(
            t.Union([
              t.String({
                description:
                  'Source of the loan (i.e., bank loan, brokerage account, credit card, home equity line of credit,               other line of credit, or personal funds of the candidate',
              }),
              t.Null(),
            ]),
          ),
          loan_source_prefix: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_state: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_street_1: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_street_2: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_suffix: t.Optional(t.Union([t.String(), t.Null()])),
          loan_source_zip: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          memo_code: t.Optional(t.Union([t.String(), t.Null()])),
          memo_text: t.Optional(t.Union([t.String(), t.Null()])),
          original_loan_amount: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          original_sub_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          payment_to_date: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          pdf_url: t.Optional(t.String()),
          personally_funded: t.Optional(t.Union([t.String(), t.Null()])),
          report_type: t.Optional(
            t.Union([
              t.String({
                description:
                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
              }),
              t.Null(),
            ]),
          ),
          report_year: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
              }),
              t.Null(),
            ]),
          ),
          schedule_a_line_number: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
          schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          secured_ind: t.Optional(t.Union([t.String(), t.Null()])),
          sub_id: t.Optional(t.String()),
          transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
    ),
  }),
  getSchedulesSchedule_dQuery: t.Object({
    creditor_debtor_name: t.Optional(t.Array(t.String())),
    max_image_number: t.Optional(t.String()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    max_amount_outstanding_beginning: t.Optional(t.Number({ format: 'float' })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    min_payment_period: t.Optional(t.Number({ format: 'float' })),
    max_amount_incurred: t.Optional(t.Number({ format: 'float' })),
    nature_of_debt: t.Optional(t.String()),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    max_amount_outstanding_close: t.Optional(t.Number({ format: 'float' })),
    candidate_id: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_date: t.Optional(t.Date()),
    committee_id: t.Optional(t.Array(t.String())),
    min_amount_outstanding_close: t.Optional(t.Number({ format: 'float' })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    max_payment_period: t.Optional(t.Number({ format: 'float' })),
    min_image_number: t.Optional(t.String()),
    min_amount_incurred: t.Optional(t.Number({ format: 'float' })),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    image_number: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: 'load_date' })),
    min_amount_outstanding_beginning: t.Optional(t.Number({ format: 'float' })),
    max_date: t.Optional(t.Date()),
  }),
  getSchedulesSchedule_dResponsedefault: t.Object({
    pagination: t.Optional(OffsetInfoSchema),
    results: t.Optional(
      t.Array(
        t.Object({
          action_code: t.Optional(t.Union([t.String(), t.Null()])),
          action_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          amount_incurred_period: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_id: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              t.Null(),
            ]),
          ),
          candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_name: t.Optional(
            t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
          ),
          candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_district: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
          committee: t.Optional(CommitteeHistorySchema),
          committee_id: t.Optional(
            t.Union([
              t.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              t.Null(),
            ]),
          ),
          committee_name: t.Optional(
            t.Union([
              t.String({
                description:
                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
              }),
              t.Null(),
            ]),
          ),
          conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_zip: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          creditor_debtor_city: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_id: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_name: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_prefix: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_state: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_street1: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_street2: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_suffix: t.Optional(t.Union([t.String(), t.Null()])),
          election_cycle: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          entity_type: t.Optional(t.Union([t.String(), t.Null()])),
          file_number: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          filing_form: t.Optional(t.Union([t.String(), t.Null()])),
          image_number: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
              }),
              t.Null(),
            ]),
          ),
          line_number: t.Optional(t.Union([t.String(), t.Null()])),
          link_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          load_date: t.Optional(t.Union([t.Date(), t.Null()])),
          nature_of_debt: t.Optional(t.Union([t.String(), t.Null()])),
          original_sub_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          outstanding_balance_beginning_of_period: t.Optional(
            t.Union([t.Number({ format: 'float' }), t.Null()]),
          ),
          outstanding_balance_close_of_period: t.Optional(
            t.Union([t.Number({ format: 'float' }), t.Null()]),
          ),
          payment_period: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          pdf_url: t.Optional(t.String()),
          report_type: t.Optional(
            t.Union([
              t.String({
                description:
                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
              }),
              t.Null(),
            ]),
          ),
          report_year: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
              }),
              t.Null(),
            ]),
          ),
          schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
          schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          sub_id: t.Optional(t.String()),
          transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
    ),
  }),
  getSchedulesSchedule_dBySub_idParams: t.Object({ sub_id: t.String() }),
  getSchedulesSchedule_dBySub_idQuery: t.Object({
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort: t.Optional(t.String({ default: 'load_date' })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getSchedulesSchedule_dBySub_idResponsedefault: t.Object({
    pagination: t.Optional(OffsetInfoSchema),
    results: t.Optional(
      t.Array(
        t.Object({
          action_code: t.Optional(t.Union([t.String(), t.Null()])),
          action_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          amount_incurred_period: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_id: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              t.Null(),
            ]),
          ),
          candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_name: t.Optional(
            t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
          ),
          candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_district: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
          committee: t.Optional(CommitteeHistorySchema),
          committee_id: t.Optional(
            t.Union([
              t.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              t.Null(),
            ]),
          ),
          committee_name: t.Optional(
            t.Union([
              t.String({
                description:
                  'The name of the committee. If a committee changes its name,     the most recent name will be shown. Committee names are not unique. Use committee_id     for looking up records.',
              }),
              t.Null(),
            ]),
          ),
          conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_zip: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          creditor_debtor_city: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_id: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_name: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_prefix: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_state: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_street1: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_street2: t.Optional(t.Union([t.String(), t.Null()])),
          creditor_debtor_suffix: t.Optional(t.Union([t.String(), t.Null()])),
          election_cycle: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          entity_type: t.Optional(t.Union([t.String(), t.Null()])),
          file_number: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          filing_form: t.Optional(t.Union([t.String(), t.Null()])),
          image_number: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
              }),
              t.Null(),
            ]),
          ),
          line_number: t.Optional(t.Union([t.String(), t.Null()])),
          link_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          load_date: t.Optional(t.Union([t.Date(), t.Null()])),
          nature_of_debt: t.Optional(t.Union([t.String(), t.Null()])),
          original_sub_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          outstanding_balance_beginning_of_period: t.Optional(
            t.Union([t.Number({ format: 'float' }), t.Null()]),
          ),
          outstanding_balance_close_of_period: t.Optional(
            t.Union([t.Number({ format: 'float' }), t.Null()]),
          ),
          payment_period: t.Optional(t.Union([t.Number({ format: 'float' }), t.Null()])),
          pdf_url: t.Optional(t.String()),
          report_type: t.Optional(
            t.Union([
              t.String({
                description:
                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
              }),
              t.Null(),
            ]),
          ),
          report_year: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
              }),
              t.Null(),
            ]),
          ),
          schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
          schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          sub_id: t.Optional(t.String()),
          transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
    ),
  }),
  getSchedulesSchedule_eQuery: t.Object({
    max_dissemination_date: t.Optional(t.Date()),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    payee_name: t.Optional(t.Array(t.String())),
    q_spender: t.Optional(t.Array(t.String())),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    last_index: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: null }),
    ),
    min_dissemination_date: t.Optional(t.Date()),
    candidate_office_state: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    filing_form: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    max_amount: t.Optional(t.String()),
    max_image_number: t.Optional(t.String()),
    min_filing_date: t.Optional(t.Date()),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    support_oppose_indicator: t.Optional(t.Array(t.UnionEnum(['S', 'O'], { default: undefined }))),
    candidate_office: t.Optional(t.Array(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined }))),
    is_notice: t.Optional(t.Array(t.Boolean())),
    line_number: t.Optional(t.String()),
    last_expenditure_amount: t.Optional(t.Number({ format: 'float', default: null })),
    last_expenditure_date: t.Optional(t.Date({ default: null })),
    candidate_id: t.Optional(t.Array(t.String())),
    last_office_total_ytd: t.Optional(t.Number({ format: 'float', default: null })),
    last_support_oppose_indicator: t.Optional(t.String({ default: null })),
    min_date: t.Optional(t.Date()),
    candidate_party: t.Optional(t.Array(t.String())),
    committee_id: t.Optional(t.Array(t.String())),
    min_image_number: t.Optional(t.String()),
    max_filing_date: t.Optional(t.Date()),
    candidate_office_district: t.Optional(t.Array(t.String())),
    min_amount: t.Optional(t.String()),
    image_number: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: '-expenditure_date' })),
    max_date: t.Optional(t.Date()),
    most_recent: t.Optional(t.Boolean()),
  }),
  getSchedulesSchedule_eBy_candidateQuery: t.Object({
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
    support_oppose: t.Optional(t.UnionEnum(['S', 'O'], { default: null })),
    election_full: t.Optional(t.Boolean({ default: true })),
    committee_id: t.Optional(t.Array(t.String())),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    api_key: t.String({ default: 'DEMO_KEY' }),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    sort: t.Optional(t.String({ default: null })),
  }),
  getSchedulesSchedule_eEfileQuery: t.Object({
    spender_name: t.Optional(t.Array(t.String())),
    min_expenditure_date: t.Optional(t.Date()),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    max_dissemination_date: t.Optional(t.Date()),
    support_oppose_indicator: t.Optional(t.Array(t.UnionEnum(['S', 'O'], { default: undefined }))),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    candidate_office: t.Optional(t.UnionEnum(['', 'H', 'S', 'P'], { default: undefined })),
    is_notice: t.Optional(t.Boolean()),
    payee_name: t.Optional(t.Array(t.String())),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    candidate_search: t.Optional(t.Array(t.String())),
    max_expenditure_amount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    min_dissemination_date: t.Optional(t.Date()),
    min_filed_date: t.Optional(t.Date()),
    candidate_id: t.Optional(t.Array(t.String())),
    candidate_office_state: t.Optional(t.Array(t.String())),
    max_filed_date: t.Optional(t.Date()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_expenditure_amount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    committee_id: t.Optional(t.Array(t.String())),
    candidate_party: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    max_expenditure_date: t.Optional(t.Date()),
    filing_form: t.Optional(t.Array(t.String())),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    candidate_office_district: t.Optional(t.Array(t.String())),
    image_number: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: '-expenditure_date' })),
    most_recent: t.Optional(t.Boolean()),
  }),
  getSchedulesSchedule_eTotalsBy_candidateQuery: t.Object({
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
  getSchedulesSchedule_fQuery: t.Object({
    max_amount: t.Optional(t.String()),
    max_image_number: t.Optional(t.String()),
    cycle: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    sort_nulls_last: t.Optional(t.Boolean({ default: false })),
    sort_hide_null: t.Optional(t.Boolean({ default: false })),
    line_number: t.Optional(t.String()),
    payee_name: t.Optional(t.Array(t.String())),
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    candidate_id: t.Optional(t.Array(t.String())),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    min_date: t.Optional(t.Date()),
    committee_id: t.Optional(t.Array(t.String())),
    api_key: t.String({ default: 'DEMO_KEY' }),
    min_amount: t.Optional(t.String()),
    min_image_number: t.Optional(t.String()),
    sort_null_only: t.Optional(t.Boolean({ default: false })),
    image_number: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.String({ default: 'expenditure_date' })),
    max_date: t.Optional(t.Date()),
  }),
  getSchedulesSchedule_fResponsedefault: t.Object({
    pagination: t.Optional(OffsetInfoSchema),
    results: t.Optional(
      t.Array(
        t.Object({
          action_code: t.Optional(t.Union([t.String(), t.Null()])),
          action_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          aggregate_general_election_expenditure: t.Optional(t.Union([t.String(), t.Null()])),
          back_reference_schedule_name: t.Optional(t.Union([t.String(), t.Null()])),
          back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_id: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              t.Null(),
            ]),
          ),
          candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_name: t.Optional(
            t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
          ),
          candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_district: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
          catolog_code: t.Optional(t.Union([t.String(), t.Null()])),
          catolog_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          committee: t.Optional(CommitteeHistorySchema),
          committee_designated_coordinated_expenditure_indicator: t.Optional(
            t.Union([t.String(), t.Null()]),
          ),
          committee_id: t.Optional(
            t.Union([
              t.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              t.Null(),
            ]),
          ),
          committee_name: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_zip: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          designated_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          designated_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
          election_cycle: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          entity_type: t.Optional(t.Union([t.String(), t.Null()])),
          entity_type_desc: t.Optional(t.Union([t.String(), t.Null()])),
          expenditure_amount: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          expenditure_date: t.Optional(t.Union([t.Date(), t.Null()])),
          expenditure_purpose_full: t.Optional(t.Union([t.String(), t.Null()])),
          expenditure_type: t.Optional(t.Union([t.String(), t.Null()])),
          expenditure_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          file_number: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          filing_form: t.Optional(t.Union([t.String(), t.Null()])),
          image_number: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
              }),
              t.Null(),
            ]),
          ),
          line_number: t.Optional(t.Union([t.String(), t.Null()])),
          link_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          load_date: t.Optional(t.Union([t.Date(), t.Null()])),
          memo_code: t.Optional(t.Union([t.String(), t.Null()])),
          memo_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          memo_text: t.Optional(t.Union([t.String(), t.Null()])),
          original_sub_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          payee_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          payee_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          payee_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          payee_name: t.Optional(t.Union([t.String(), t.Null()])),
          pdf_url: t.Optional(t.String()),
          report_type: t.Optional(
            t.Union([
              t.String({
                description:
                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
              }),
              t.Null(),
            ]),
          ),
          report_year: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
              }),
              t.Null(),
            ]),
          ),
          schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
          schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          sub_id: t.Optional(t.String()),
          subordinate_committee: t.Optional(CommitteeHistorySchema),
          subordinate_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
          unlimited_spending_flag: t.Optional(t.Union([t.String(), t.Null()])),
          unlimited_spending_flag_full: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
    ),
  }),
  getSchedulesSchedule_fBySub_idParams: t.Object({ sub_id: t.String() }),
  getSchedulesSchedule_fBySub_idQuery: t.Object({
    per_page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 20 }),
    ),
    api_key: t.String({ default: 'DEMO_KEY' }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
  }),
  getSchedulesSchedule_fBySub_idResponsedefault: t.Object({
    pagination: t.Optional(OffsetInfoSchema),
    results: t.Optional(
      t.Array(
        t.Object({
          action_code: t.Optional(t.Union([t.String(), t.Null()])),
          action_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          aggregate_general_election_expenditure: t.Optional(t.Union([t.String(), t.Null()])),
          back_reference_schedule_name: t.Optional(t.Union([t.String(), t.Null()])),
          back_reference_transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_id: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nA unique identifier assigned to each candidate registered with the FEC.\nIf a person runs for several offices, that person will have separate candidate IDs for each office.\n',
              }),
              t.Null(),
            ]),
          ),
          candidate_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_name: t.Optional(
            t.Union([t.String({ description: 'Name of candidate running for office' }), t.Null()]),
          ),
          candidate_office: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_district: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_office_state_full: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_prefix: t.Optional(t.Union([t.String(), t.Null()])),
          candidate_suffix: t.Optional(t.Union([t.String(), t.Null()])),
          catolog_code: t.Optional(t.Union([t.String(), t.Null()])),
          catolog_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          committee: t.Optional(CommitteeHistorySchema),
          committee_designated_coordinated_expenditure_indicator: t.Optional(
            t.Union([t.String(), t.Null()]),
          ),
          committee_id: t.Optional(
            t.Union([
              t.String({
                description:
                  "\nA unique identifier assigned to each committee or filer registered with the FEC. In general committee id's begin with the letter C which is followed by eight digits.\n",
              }),
              t.Null(),
            ]),
          ),
          committee_name: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_city: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_state: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_street1: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_street2: t.Optional(t.Union([t.String(), t.Null()])),
          conduit_committee_zip: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          designated_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          designated_committee_name: t.Optional(t.Union([t.String(), t.Null()])),
          election_cycle: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          entity_type: t.Optional(t.Union([t.String(), t.Null()])),
          entity_type_desc: t.Optional(t.Union([t.String(), t.Null()])),
          expenditure_amount: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          expenditure_date: t.Optional(t.Union([t.Date(), t.Null()])),
          expenditure_purpose_full: t.Optional(t.Union([t.String(), t.Null()])),
          expenditure_type: t.Optional(t.Union([t.String(), t.Null()])),
          expenditure_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          file_number: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          filing_form: t.Optional(t.Union([t.String(), t.Null()])),
          image_number: t.Optional(
            t.Union([
              t.String({
                description:
                  '\nAn unique identifier for each page where the electronic or paper filing is reported.\n',
              }),
              t.Null(),
            ]),
          ),
          line_number: t.Optional(t.Union([t.String(), t.Null()])),
          link_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          load_date: t.Optional(t.Union([t.Date(), t.Null()])),
          memo_code: t.Optional(t.Union([t.String(), t.Null()])),
          memo_code_full: t.Optional(t.Union([t.String(), t.Null()])),
          memo_text: t.Optional(t.Union([t.String(), t.Null()])),
          original_sub_id: t.Optional(
            t.Union([
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              t.Null(),
            ]),
          ),
          payee_first_name: t.Optional(t.Union([t.String(), t.Null()])),
          payee_last_name: t.Optional(t.Union([t.String(), t.Null()])),
          payee_middle_name: t.Optional(t.Union([t.String(), t.Null()])),
          payee_name: t.Optional(t.Union([t.String(), t.Null()])),
          pdf_url: t.Optional(t.String()),
          report_type: t.Optional(
            t.Union([
              t.String({
                description:
                  'Name of report where the underlying data comes from:\n    - 10D Pre-Election\n    - 10G Pre-General\n    - 10P Pre-Primary\n    - 10R Pre-Run-Off\n    - 10S Pre-Special\n    - 12C Pre-Convention\n    - 12G Pre-General\n    - 12P Pre-Primary\n    - 12R Pre-Run-Off\n    - 12S Pre-Special\n    - 30D Post-Election\n    - 30G Post-General\n    - 30P Post-Primary\n    - 30R Post-Run-Off\n    - 30S Post-Special\n    - 60D Post-Convention\n    - M1  January Monthly\n    - M10 October Monthly\n    - M11 November Monthly\n    - M12 December Monthly\n    - M2  February Monthly\n    - M3  March Monthly\n    - M4  April Monthly\n    - M5  May Monthly\n    - M6  June Monthly\n    - M7  July Monthly\n    - M8  August Monthly\n    - M9  September Monthly\n    - MY  Mid-Year Report\n    - Q1  April Quarterly\n    - Q2  July Quarterly\n    - Q3  October Quarterly\n    - TER Termination Report\n    - YE  Year-End\n    - ADJ COMP ADJUST AMEND\n    - CA  COMPREHENSIVE AMEND\n    - 90S Post Inaugural Supplement\n    - 90D Post Inaugural\n    - 48  48 Hour Notification\n    - 24  24 Hour Notification\n    - M7S July Monthly/Semi-Annual\n    - MSA Monthly Semi-Annual (MY)\n    - MYS Monthly Year End/Semi-Annual\n    - Q2S July Quarterly/Semi-Annual\n    - QSA Quarterly Semi-Annual (MY)\n    - QYS Quarterly Year End/Semi-Annual\n    - QYE Quarterly Semi-Annual (YE)\n    - QMS Quarterly Mid-Year/ Semi-Annual\n    - MSY Monthly Semi-Annual (YE)\n',
              }),
              t.Null(),
            ]),
          ),
          report_year: t.Optional(
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
                description:
                  '\nForms with coverage date - \n    year from the coverage ending date.\nForms without coverage date - \n    year from the receipt date.\n',
              }),
              t.Null(),
            ]),
          ),
          schedule_type: t.Optional(t.Union([t.String(), t.Null()])),
          schedule_type_full: t.Optional(t.Union([t.String(), t.Null()])),
          sub_id: t.Optional(t.String()),
          subordinate_committee: t.Optional(CommitteeHistorySchema),
          subordinate_committee_id: t.Optional(t.Union([t.String(), t.Null()])),
          transaction_id: t.Optional(t.Union([t.String(), t.Null()])),
          unlimited_spending_flag: t.Optional(t.Union([t.String(), t.Null()])),
          unlimited_spending_flag_full: t.Optional(t.Union([t.String(), t.Null()])),
        }),
      ),
    ),
  }),
} as const

export type SchedulesModel = {
  [k in keyof typeof SchedulesModel]: UnwrapSchema<(typeof SchedulesModel)[k]>
}
