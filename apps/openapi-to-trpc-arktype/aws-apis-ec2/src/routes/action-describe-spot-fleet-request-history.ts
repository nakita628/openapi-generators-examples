import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeSpotFleetRequestHistoryRouter = t.router({
  getActionDescribeSpotFleetRequestHistory: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'EventType?': "'instanceChange' | 'fleetRequestChange' | 'error' | 'information'",
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
        SpotFleetRequestId: 'string',
        StartTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Action: "'DescribeSpotFleetRequestHistory'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotFleetRequestHistory: t.procedure
    .input(type({ Action: "'DescribeSpotFleetRequestHistory'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
