import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, SecurityGroupIdSchema, SecurityGroupNameSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeSecurityGroupsRouter = t.router({
  getActionDescribeSecurityGroups: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'GroupId?': type(type(SecurityGroupIdSchema).and('unknown')).array(),
        'GroupName?': type(type(SecurityGroupNameSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        Action: "'DescribeSecurityGroups'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSecurityGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeSecurityGroups'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
