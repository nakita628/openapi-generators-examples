import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteReplicationGroupRouter = t.router({
  getActionDeleteReplicationGroup: t.procedure
    .input(
      type({
        ReplicationGroupId: 'string',
        'RetainPrimaryCluster?': 'boolean',
        'FinalSnapshotIdentifier?': 'string',
        Action: "'DeleteReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteReplicationGroup: t.procedure
    .input(type({ Action: "'DeleteReplicationGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
