import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const radAnalystRouter = t.router({
  getRadAnalyst: t.procedure
    .input(
      type({
        'min_assignment_update_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'max_assignment_update_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'analyst_short_id?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'email?': 'string[]',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort_nulls_last?': 'boolean',
        'title?': 'string[]',
        'sort_hide_null?': 'boolean',
        'committee_id?': 'string[]',
        'name?': 'string[]',
        'telephone_ext?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        api_key: 'string',
        'analyst_id?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'sort_null_only?': 'boolean',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
