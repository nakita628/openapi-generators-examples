import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifySnapshotCopyRetentionPeriodRouter = t.router({
  getActionModifySnapshotCopyRetentionPeriod: t.procedure
    .input(
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        RetentionPeriod: 'number.integer',
        'Manual?': 'boolean',
        Action: "'ModifySnapshotCopyRetentionPeriod'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotCopyRetentionPeriod: t.procedure
    .input(type({ Action: "'ModifySnapshotCopyRetentionPeriod'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
