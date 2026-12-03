import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const committeesRouter = t.router({
  getCommittees: t.procedure
    .input(
      type({
        'designation?': type("'' | 'A' | 'J' | 'P' | 'U' | 'B' | 'D'").array(),
        'max_first_f1_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'min_first_f1_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cycle?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'filing_frequency?': type("'' | 'A' | 'M' | 'N' | 'Q' | 'T' | 'W' | '-A' | '-T'").array(),
        'sort_nulls_last?': 'boolean',
        'sort_hide_null?': 'boolean',
        'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'state?': 'string[]',
        'sponsor_candidate_id?': 'string[]',
        'q?': 'string[]',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'min_last_f1_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'candidate_id?': 'string[]',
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
        'min_first_file_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'committee_id?': 'string[]',
        api_key: 'string',
        'sort_null_only?': 'boolean',
        'max_last_f1_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'treasurer_name?': 'string[]',
        'organization_type?': type("'' | 'C' | 'L' | 'M' | 'T' | 'V' | 'W'").array(),
        'max_first_file_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'party?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
