import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeReplicationGroupsRouter = t.router({
  getActionDescribeReplicationGroups: t.procedure
    .input(
      type({
        'ReplicationGroupId?': 'string',
        'MaxRecords?': 'number.integer',
        'Marker?': 'string',
        Action: "'DescribeReplicationGroups'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeReplicationGroups: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeReplicationGroups'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
