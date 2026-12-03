import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeWarmPoolRouter = t.router({
  getActionDescribeWarmPool: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'MaxRecords?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeWarmPool'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeWarmPool: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeWarmPool'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
