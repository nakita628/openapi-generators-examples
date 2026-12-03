import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionResetSnapshotAttributeRouter = t.router({
  getActionResetSnapshotAttribute: t.procedure
    .input(
      type({
        Attribute: "'productCodes' | 'createVolumePermission'",
        SnapshotId: 'string',
        'DryRun?': 'boolean',
        Action: "'ResetSnapshotAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetSnapshotAttribute: t.procedure
    .input(type({ Action: "'ResetSnapshotAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
