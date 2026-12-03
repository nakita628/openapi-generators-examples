import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeSnapshotAttributeRouter = t.router({
  getActionDescribeSnapshotAttribute: t.procedure
    .input(
      type({
        Attribute: "'productCodes' | 'createVolumePermission'",
        SnapshotId: 'string',
        'DryRun?': 'boolean',
        Action: "'DescribeSnapshotAttribute'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeSnapshotAttribute: t.procedure
    .input(type({ Action: "'DescribeSnapshotAttribute'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
