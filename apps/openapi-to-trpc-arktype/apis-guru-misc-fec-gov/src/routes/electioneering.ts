import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const electioneeringRouter = t.router({
  getElectioneering: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'max_amount?': 'string',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        api_key: 'string',
        'min_amount?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_null_only?': 'boolean',
        'description?': 'string',
        'sort?': 'string',
        'report_year?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'last_index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectioneeringAggregates: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectioneeringByCandidate: t.procedure
    .input(
      type({
        'office?': "'house' | 'senate' | 'president'",
        'candidate_id?': 'string[]',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'district?': 'string',
        'state?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        'sort_nulls_last?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElectioneeringTotalsByCandidate: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_hide_null?': 'boolean',
        'election_full?': 'boolean',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
