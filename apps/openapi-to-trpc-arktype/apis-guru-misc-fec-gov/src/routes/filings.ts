import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const filingsRouter = t.router({
  getFilings: t.procedure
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
        'candidate_id?': 'string[]',
        'committee_type?': 'string',
        'beginning_image_number?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string[]',
        'committee_id?': 'string[]',
        api_key: 'string',
        'min_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sort_null_only?': 'boolean',
        'q_filer?': 'string[]',
        'report_type?': 'string[]',
        'party?': 'string[]',
        'most_recent?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
