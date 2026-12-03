import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeTrafficSourcesRouter = t.router({
  getActionDescribeTrafficSources: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'TrafficSourceType?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'NextToken?': 'string',
        'MaxRecords?': 'number.integer',
        Action: "'DescribeTrafficSources'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeTrafficSources: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeTrafficSources'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
