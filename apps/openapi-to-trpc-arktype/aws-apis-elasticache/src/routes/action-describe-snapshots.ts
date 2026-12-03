import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeSnapshotsRouter = t.router({
  getActionDescribeSnapshots: t.procedure
    .input(
      type({
        'ReplicationGroupId?': 'string',
        'CacheClusterId?': 'string',
        'SnapshotName?': 'string',
        'SnapshotSource?': 'string',
        'Marker?': 'string',
        'MaxRecords?': 'number.integer',
        'ShowNodeGroupConfig?': 'boolean',
        Action: "'DescribeSnapshots'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshots: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeSnapshots'",
        Version: "'2015-02-02'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
