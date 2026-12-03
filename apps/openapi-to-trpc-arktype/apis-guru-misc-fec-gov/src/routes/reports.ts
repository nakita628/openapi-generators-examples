import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const reportsRouter = t.router({
  getReportsEntityType: t.procedure
    .input(
      type({
        'min_debts_owed_amount?': 'string',
        'max_debts_owed_expenditures?': 'string',
        'sort_hide_null?': 'boolean',
        'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'max_cash_on_hand_end_period_amount?': 'string',
        'filer_type?': "'e-file' | 'paper'",
        'max_party_coordinated_expenditures?': 'string',
        'q_spender?': 'string[]',
        'max_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'max_independent_expenditures?': 'string',
        'min_party_coordinated_expenditures?': 'string',
        'committee_type?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_total_contributions?': 'string',
        api_key: 'string',
        'min_cash_on_hand_end_period_amount?': 'string',
        'min_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort_null_only?': 'boolean',
        'min_independent_expenditures?': 'string',
        'q_filer?': 'string[]',
        'max_disbursements_amount?': 'string',
        'max_total_contributions?': 'string',
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'amendment_indicator?': type("'' | 'N' | 'A' | 'T' | 'C' | 'M' | 'S'").array(),
        'sort_nulls_last?': 'boolean',
        'max_receipts_amount?': 'string',
        'is_amended?': 'boolean',
        'min_disbursements_amount?': 'string',
        'min_receipts_amount?': 'string',
        'candidate_id?': 'string',
        'beginning_image_number?': 'string[]',
        'sort?': 'string[]',
        'committee_id?': 'string[]',
        'report_type?': 'string[]',
        'most_recent?': 'boolean',
        entity_type: "'presidential' | 'pac-party' | 'house-senate' | 'ie-only'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
