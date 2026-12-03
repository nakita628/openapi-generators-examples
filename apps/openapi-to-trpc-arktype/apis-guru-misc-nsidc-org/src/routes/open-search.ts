import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const OpenSearchRouter = t.router({
  getOpenSearch: t.procedure
    .input(
      type({
        'searchTerms?': 'string',
        'count?': 'number.integer',
        'startIndex?': 'number.integer',
        'spatial?': 'string',
        'sortKeys?':
          "'score,,desc' | 'spatial_area,,asc' | 'spatial_area,,desc' | 'temporal_duration,,asc' | 'temporal_duration,,desc' | 'updated,,desc'",
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'facetFilters?': 'string',
        'source?': "'NSIDC' | 'ADE'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
