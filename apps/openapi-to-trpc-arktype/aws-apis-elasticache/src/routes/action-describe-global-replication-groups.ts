import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeGlobalReplicationGroupsRouter = t.router({
  getActionDescribeGlobalReplicationGroups: t.procedure
    .input(
      type({
        'GlobalReplicationGroupId?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        'ShowMemberInfo?': 'boolean',
        Action: "'DescribeGlobalReplicationGroups'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeGlobalReplicationGroups: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeGlobalReplicationGroups'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
