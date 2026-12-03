import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, TrafficMirrorSessionIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeTrafficMirrorSessionsRouter = t.router({
  getActionDescribeTrafficMirrorSessions: t.procedure
    .input(
      type({
        'TrafficMirrorSessionId?': type(type(TrafficMirrorSessionIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'DescribeTrafficMirrorSessions'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrafficMirrorSessions: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTrafficMirrorSessions'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
