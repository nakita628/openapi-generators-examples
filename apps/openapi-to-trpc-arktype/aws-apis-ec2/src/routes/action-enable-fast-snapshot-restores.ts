import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SnapshotIdSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionEnableFastSnapshotRestoresRouter = t.router({
  getActionEnableFastSnapshotRestores: t.procedure
    .input(
      type({
        AvailabilityZone: type(type(StringSchema).and('unknown')).array(),
        SourceSnapshotId: type(type(SnapshotIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'EnableFastSnapshotRestores'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableFastSnapshotRestores: t.procedure
    .input(type({ Action: "'EnableFastSnapshotRestores'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
