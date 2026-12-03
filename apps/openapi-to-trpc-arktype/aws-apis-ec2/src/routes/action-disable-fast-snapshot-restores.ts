import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SnapshotIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionDisableFastSnapshotRestoresRouter = t.router({
  getActionDisableFastSnapshotRestores: t.procedure
    .input(
      type({
        AvailabilityZone: type(type(StringSchema).and('unknown')).array(),
        SourceSnapshotId: type(type(SnapshotIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DisableFastSnapshotRestores'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisableFastSnapshotRestores: t.procedure
    .input(type({ Action: "'DisableFastSnapshotRestores'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
