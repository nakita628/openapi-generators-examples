import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRestoreSnapshotFromRecycleBinRouter = t.router({
  getActionRestoreSnapshotFromRecycleBin: t.procedure
    .input(
      type({
        SnapshotId: 'string',
        'DryRun?': 'boolean',
        Action: "'RestoreSnapshotFromRecycleBin'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreSnapshotFromRecycleBin: t.procedure
    .input(type({ Action: "'RestoreSnapshotFromRecycleBin'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
