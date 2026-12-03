import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeSpotFleetInstancesRouter = t.router({
  getActionDescribeSpotFleetInstances: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'MaxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'NextToken?': 'string',
        SpotFleetRequestId: 'string',
        Action: "'DescribeSpotFleetInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotFleetInstances: t.procedure
    .input(type({ Action: "'DescribeSpotFleetInstances'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
