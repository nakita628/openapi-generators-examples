import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessGroupIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessGroupsRouter = t.router({
  getActionDescribeVerifiedAccessGroups: t.procedure
    .input(
      type({
        'VerifiedAccessGroupId?': type(type(VerifiedAccessGroupIdSchema).and('unknown')).array(),
        'VerifiedAccessInstanceId?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeVerifiedAccessGroups'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessGroups: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVerifiedAccessGroups'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
