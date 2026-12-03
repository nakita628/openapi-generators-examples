import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeDBClusterSnapshotAttributesRouter = t.router({
  getActionDescribeDBClusterSnapshotAttributes: t.procedure
    .input(
      type({
        DBClusterSnapshotIdentifier: 'string',
        Action: "'DescribeDBClusterSnapshotAttributes'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBClusterSnapshotAttributes: t.procedure
    .input(type({ Action: "'DescribeDBClusterSnapshotAttributes'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
