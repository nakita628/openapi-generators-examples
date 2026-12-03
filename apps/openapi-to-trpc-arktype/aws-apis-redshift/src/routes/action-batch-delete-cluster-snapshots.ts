import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteClusterSnapshotMessageSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchDeleteClusterSnapshotsRouter = t.router({
  getActionBatchDeleteClusterSnapshots: t.procedure
    .input(
      type({
        Identifiers: type(type(DeleteClusterSnapshotMessageSchema).and('unknown')).array(),
        Action: "'BatchDeleteClusterSnapshots'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDeleteClusterSnapshots: t.procedure
    .input(type({ Action: "'BatchDeleteClusterSnapshots'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
