import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeAutoScalingGroupsRouter = t.router({
  getActionDescribeAutoScalingGroups: t.procedure
    .input(
      type({
        'AutoScalingGroupNames?': type(XmlStringMaxLen255Schema).array(),
        'NextToken?': 'string',
        'MaxRecords?': 'number.integer',
        'Filters?': type(FilterSchema).array(),
        Action: "'DescribeAutoScalingGroups'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeAutoScalingGroups: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeAutoScalingGroups'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
