import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const totalsRouter = t.router({
  getTotalsByEntity: t.procedure
    .input(
      type({
        cycle: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_nulls_last?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_null_only?': 'boolean',
        'sort_hide_null?': 'boolean',
        'sort?': 'string',
        api_key: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTotalsEntityType: t.procedure
    .input(
      type({
        'max_first_f1_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'min_receipts?': 'string',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'filing_frequency?': type("'' | 'A' | 'M' | 'N' | 'Q' | 'T' | 'W' | '-A' | '-T'").array(),
        'max_receipts?': 'string',
        'sort_hide_null?': 'boolean',
        'sort_nulls_last?': 'boolean',
        'min_last_debts_owed_by_committee?': 'string',
        'max_last_cash_on_hand_end_period?': 'string',
        'treasurer_name?': 'string[]',
        'sponsor_candidate_id?': 'string[]',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_disbursements?': 'string',
        'committee_state?': 'string[]',
        'committee_type?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_last_debts_owed_by_committee?': 'string',
        'committee_id?': 'string[]',
        api_key: 'string',
        'committee_designation?': 'string[]',
        'sort_null_only?': 'boolean',
        'min_first_f1_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'organization_type?': type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
        'sort?': 'string',
        'min_disbursements?': 'string',
        'min_last_cash_on_hand_end_period?': 'string',
        entity_type: "'presidential' | 'pac' | 'party' | 'pac-party' | 'house-senate' | 'ie-only'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
