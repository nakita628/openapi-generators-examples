import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const candidatesRouter = t.router({
  getCandidates: t.procedure
    .input(
      type({
        'office?': type("'' | 'H' | 'S' | 'P'").array(),
        'candidate_status?': type("'' | 'C' | 'F' | 'N' | 'P'").array(),
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'district?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'sort_hide_null?': 'boolean',
        'year?': 'string',
        'state?': 'string[]',
        'name?': 'string[]',
        'is_active_candidate?': 'boolean',
        'q?': 'string[]',
        'federal_funds_flag?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'candidate_id?': 'string[]',
        'min_first_file_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'has_raised_funds?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'incumbent_challenge?': type("'' | 'I' | 'C' | 'O'").array(),
        'sort_null_only?': 'boolean',
        'max_first_file_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'party?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesSearch: t.procedure
    .input(
      type({
        'office?': type("'' | 'H' | 'S' | 'P'").array(),
        'candidate_status?': type("'' | 'C' | 'F' | 'N' | 'P'").array(),
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'district?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'sort_hide_null?': 'boolean',
        'year?': 'string',
        'state?': 'string[]',
        'name?': 'string[]',
        'is_active_candidate?': 'boolean',
        'q?': 'string[]',
        'federal_funds_flag?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'candidate_id?': 'string[]',
        'min_first_file_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'has_raised_funds?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'incumbent_challenge?': type("'' | 'I' | 'C' | 'O'").array(),
        'sort_null_only?': 'boolean',
        'max_first_file_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'party?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotals: t.procedure
    .input(
      type({
        'office?': type("'' | 'H' | 'S' | 'P'").array(),
        'min_receipts?': 'string',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'district?': 'string[]',
        'max_receipts?': 'string',
        'sort_hide_null?': 'boolean',
        'state?': 'string[]',
        'max_debts_owed_by_committee?': 'string',
        'sort_nulls_last?': 'boolean',
        'min_debts_owed_by_committee?': 'string',
        'is_active_candidate?': 'boolean',
        'q?': 'string[]',
        'federal_funds_flag?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_cash_on_hand_end_period?': 'string',
        'max_disbursements?': 'string',
        'candidate_id?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'has_raised_funds?': 'boolean',
        'election_full?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'min_cash_on_hand_end_period?': 'string',
        'sort?': 'string',
        'party?': 'string[]',
        'min_disbursements?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsAggregates: t.procedure
    .input(
      type({
        'office?': "'' | 'H' | 'S' | 'P'",
        'sort_nulls_last?': 'boolean',
        'district?': 'string[]',
        'state?': 'string[]',
        'min_election_cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'is_active_candidate?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_election_cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'aggregate_by?': "'office' | 'office-state' | 'office-state-district' | 'office-party'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'sort?': 'string[]',
        'party?': "'' | 'DEM' | 'REP' | 'OTHER'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsByOffice: t.procedure
    .input(
      type({
        'office?': "'' | 'H' | 'S' | 'P'",
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_election_cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'election_full?': 'boolean',
        api_key: 'string',
        'is_active_candidate?': 'boolean',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_election_cycle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidatesTotalsByOfficeByParty: t.procedure
    .input(
      type({
        'office?': "'' | 'H' | 'S' | 'P'",
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'election_full?': 'boolean',
        api_key: 'string',
        'is_active_candidate?': 'boolean',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
