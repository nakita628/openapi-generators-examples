import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifySnapshotTierRouter = t.router({
  getActionModifySnapshotTier: t.procedure
    .input(
      type({
        SnapshotId: 'string',
        'StorageTier?': "'archive'",
        'DryRun?': 'boolean',
        Action: "'ModifySnapshotTier'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotTier: t.procedure
    .input(type({ Action: "'ModifySnapshotTier'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
