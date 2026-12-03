import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceRefreshesRouter = t.router({
  getActionDescribeInstanceRefreshes: t.procedure
    .input(
      type({
        AutoScalingGroupName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'InstanceRefreshIds?': type(XmlStringMaxLen255Schema).array(),
        'NextToken?': 'string',
        'MaxRecords?': 'number.integer',
        Action: "'DescribeInstanceRefreshes'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceRefreshes: t.procedure
    .input(type({ Action: "'DescribeInstanceRefreshes'", Version: "'2011-01-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
