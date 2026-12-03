import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const committeeRouter = t.router({
  getCommitteeCommitteeId: t.procedure
    .input(
      type({
        'designation?': type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
        'committee_type?': type(
          type.enumerated(
            '',
            'C',
            'D',
            'E',
            'H',
            'I',
            'N',
            'O',
            'P',
            'Q',
            'S',
            'U',
            'V',
            'W',
            'X',
            'Y',
            'Z',
          ),
        ).array(),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filing_frequency?': type("'' | 'A' | 'M' | 'N' | 'Q' | 'T' | 'W' | '-A' | '-T'").array(),
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_nulls_last?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'organization_type?': type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
        'sort?': 'string',
        committee_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidates: t.procedure
    .input(
      type({
        'office?': type("'' | 'H' | 'S' | 'P'").array(),
        'candidate_status?': type("'' | 'C' | 'F' | 'N' | 'P'").array(),
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_nulls_last?': 'boolean',
        'state?': 'string[]',
        'district?': 'string[]',
        'year?': 'string',
        'name?': 'string[]',
        'sort_hide_null?': 'boolean',
        'federal_funds_flag?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'has_raised_funds?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'incumbent_challenge?': type("'' | 'I' | 'C' | 'O'").array(),
        'party?': 'string[]',
        committee_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidatesHistory: t.procedure
    .input(
      type({
        api_key: 'string',
        'sort_nulls_last?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_null_only?': 'boolean',
        'sort_hide_null?': 'boolean',
        'sort?': 'string',
        'election_full?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        committee_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdCandidatesHistoryCycle: t.procedure
    .input(
      type({
        api_key: 'string',
        'sort_nulls_last?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_null_only?': 'boolean',
        'sort_hide_null?': 'boolean',
        'sort?': 'string',
        'election_full?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        committee_id: 'string',
        cycle: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdFilings: t.procedure
    .input(
      type({
        'office?': type("'' | 'H' | 'S' | 'P'").array(),
        'file_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'form_category?': 'string[]',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'district?': 'string[]',
        'document_type?': 'string[]',
        'sort_hide_null?': 'boolean',
        'state?': 'string[]',
        'amendment_indicator?': type("'' | 'N' | 'A' | 'T' | 'C' | 'M' | 'S'").array(),
        'sort_nulls_last?': 'boolean',
        'is_amended?': 'boolean',
        'filer_type?': "'e-file' | 'paper'",
        'max_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'primary_general_indicator?': 'string[]',
        'request_type?': 'string[]',
        'report_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'form_type?': 'string[]',
        'committee_type?': 'string',
        'beginning_image_number?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
        api_key: 'string',
        'min_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort_null_only?': 'boolean',
        'q_filer?': 'string[]',
        'report_type?': 'string[]',
        'party?': 'string[]',
        'most_recent?': 'boolean',
        committee_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdHistory: t.procedure
    .input(
      type({
        'designation?': type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        committee_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdHistoryCycle: t.procedure
    .input(
      type({
        'designation?': type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        committee_id: 'string',
        cycle: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdReports: t.procedure
    .input(
      type({
        'min_debts_owed_amount?': 'string',
        'max_disbursements_amount?': 'string',
        'max_total_contributions?': 'string',
        'max_debts_owed_expenditures?': 'string',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_nulls_last?': 'boolean',
        'sort_hide_null?': 'boolean',
        'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'max_receipts_amount?': 'string',
        'max_cash_on_hand_end_period_amount?': 'string',
        'is_amended?': 'boolean',
        'min_disbursements_amount?': 'string',
        'max_party_coordinated_expenditures?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_independent_expenditures?': 'string',
        'min_receipts_amount?': 'string',
        'min_party_coordinated_expenditures?': 'string',
        'candidate_id?': 'string',
        'beginning_image_number?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'type?': 'string[]',
        'sort?': 'string[]',
        'min_total_contributions?': 'string',
        api_key: 'string',
        'min_cash_on_hand_end_period_amount?': 'string',
        'sort_null_only?': 'boolean',
        'min_independent_expenditures?': 'string',
        'report_type?': 'string[]',
        committee_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteeCommitteeIdTotals: t.procedure
    .input(
      type({
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_nulls_last?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_null_only?': 'boolean',
        'sort_hide_null?': 'boolean',
        'sort?': 'string',
        api_key: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        committee_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
