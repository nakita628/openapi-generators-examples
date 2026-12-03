import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, TrafficMirrorTargetIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTrafficMirrorTargetsRouter = t.router({
  getActionDescribeTrafficMirrorTargets: t.procedure
    .input(
      type({
        'TrafficMirrorTargetId?': type(type(TrafficMirrorTargetIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'DescribeTrafficMirrorTargets'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrafficMirrorTargets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTrafficMirrorTargets'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
