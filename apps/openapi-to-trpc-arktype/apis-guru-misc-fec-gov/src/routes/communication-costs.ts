import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const communicationCostsRouter = t.router({
  getCommunicationCosts: t.procedure
    .input(
      type({
        'max_amount?': 'string',
        'max_image_number?': 'string',
        'sort_nulls_last?': 'boolean',
        'support_oppose_indicator?': type("'S' | 'O'").array(),
        'sort_hide_null?': 'boolean',
        'line_number?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'candidate_id?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'committee_id?': 'string[]',
        api_key: 'string',
        'min_amount?': 'string',
        'min_image_number?': 'string',
        'sort_null_only?': 'boolean',
        'image_number?': 'string[]',
        'sort?': 'string',
        'max_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationCostsAggregates: t.procedure
    .input(
      type({
        'candidate_id?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'support_oppose_indicator?': "'S' | 'O'",
        'sort_hide_null?': 'boolean',
        'sort_nulls_last?': 'boolean',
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
  getCommunicationCostsByCandidate: t.procedure
    .input(
      type({
        'office?': "'house' | 'senate' | 'president'",
        'candidate_id?': 'string[]',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'district?': 'string',
        'state?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'support_oppose?': "'S' | 'O'",
        'election_full?': 'boolean',
        'sort_hide_null?': 'boolean',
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
  getCommunicationCostsTotalsByCandidate: t.procedure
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
