import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SpotFleetRequestIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSpotFleetRequestsRouter = t.router({
  getActionDescribeSpotFleetRequests: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        'SpotFleetRequestId?': type(type(SpotFleetRequestIdSchema).and('unknown')).array(),
        Action: "'DescribeSpotFleetRequests'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSpotFleetRequests: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeSpotFleetRequests'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
