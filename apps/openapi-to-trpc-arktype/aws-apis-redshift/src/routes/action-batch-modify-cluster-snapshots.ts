import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchModifyClusterSnapshotsRouter = t.router({
  getActionBatchModifyClusterSnapshots: t.procedure
    .input(
      type({
        SnapshotIdentifierList: type(type(StringSchema).and('unknown')).array(),
        'ManualSnapshotRetentionPeriod?': 'number.integer',
        'Force?': 'boolean',
        Action: "'BatchModifyClusterSnapshots'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchModifyClusterSnapshots: t.procedure
    .input(type({ Action: "'BatchModifyClusterSnapshots'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
