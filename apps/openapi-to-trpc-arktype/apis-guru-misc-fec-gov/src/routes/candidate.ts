import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const candidateRouter = t.router({
  getCandidateCandidateId: t.procedure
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
        candidate_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidateCandidateIdCommittees: t.procedure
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
        candidate_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidateCandidateIdCommitteesHistory: t.procedure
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
        candidate_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidateCandidateIdCommitteesHistoryCycle: t.procedure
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
        candidate_id: 'string',
        cycle: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidateCandidateIdFilings: t.procedure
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
        candidate_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidateCandidateIdHistory: t.procedure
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
        candidate_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidateCandidateIdHistoryCycle: t.procedure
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
        candidate_id: 'string',
        cycle: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCandidateCandidateIdTotals: t.procedure
    .input(
      type({
        'sort_nulls_last?': 'boolean',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        candidate_id: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
