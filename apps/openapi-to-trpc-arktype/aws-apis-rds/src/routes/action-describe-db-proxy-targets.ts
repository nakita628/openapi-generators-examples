import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeDBProxyTargetsRouter = t.router({
  getActionDescribeDBProxyTargets: t.procedure
    .input(
      type({
        DBProxyName: 'string',
        'TargetGroupName?': 'string',
        'Filters?': type(type(FilterSchema).and('unknown')).array(),
        'Marker?': 'string',
        'MaxRecords?': 'number.integer >= 20 & number.integer <= 100',
        Action: "'DescribeDBProxyTargets'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBProxyTargets: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDBProxyTargets'",
        Version: "'2014-10-31'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
