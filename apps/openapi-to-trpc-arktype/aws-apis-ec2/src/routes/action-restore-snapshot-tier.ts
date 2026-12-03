import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRestoreSnapshotTierRouter = t.router({
  getActionRestoreSnapshotTier: t.procedure
    .input(
      type({
        SnapshotId: 'string',
        'TemporaryRestoreDays?': 'number.integer',
        'PermanentRestore?': 'boolean',
        'DryRun?': 'boolean',
        Action: "'RestoreSnapshotTier'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreSnapshotTier: t.procedure
    .input(type({ Action: "'RestoreSnapshotTier'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
