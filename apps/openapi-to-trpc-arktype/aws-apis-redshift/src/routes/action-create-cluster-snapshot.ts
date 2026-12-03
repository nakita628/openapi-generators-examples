import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateClusterSnapshotRouter = t.router({
  getActionCreateClusterSnapshot: t.procedure
    .input(
      type({
        SnapshotIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ManualSnapshotRetentionPeriod?': 'number.integer',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateClusterSnapshot'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClusterSnapshot: t.procedure
    .input(type({ Action: "'CreateClusterSnapshot'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
