import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const efileRouter = t.router({
  getEfileFilings: t.procedure
    .input(
      type({
        'file_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'min_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'q_filer?': 'string[]',
        'sort_null_only?': 'boolean',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEfileReportsHouseSenate: t.procedure
    .input(
      type({
        'file_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'min_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'q_filer?': 'string[]',
        'sort_null_only?': 'boolean',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEfileReportsPacParty: t.procedure
    .input(
      type({
        'file_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'min_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'q_filer?': 'string[]',
        'sort_null_only?': 'boolean',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEfileReportsPresidential: t.procedure
    .input(
      type({
        'file_number?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'sort_nulls_last?': 'boolean',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        api_key: 'string',
        'min_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_receipt_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'q_filer?': 'string[]',
        'sort_null_only?': 'boolean',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
