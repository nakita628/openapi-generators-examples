import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeClusterSecurityGroupsRouter = t.router({
  getActionDescribeClusterSecurityGroups: t.procedure
    .input(
      type({
        'ClusterSecurityGroupName?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': 'number.integer',
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'TagKeys?': type(type(StringSchema).and('unknown')).array(),
        'TagValues?': type(type(StringSchema).and('unknown')).array(),
        Action: "'DescribeClusterSecurityGroups'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeClusterSecurityGroups: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeClusterSecurityGroups'",
        Version: "'2012-12-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
