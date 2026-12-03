import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeDBSnapshotAttributesRouter = t.router({
  getActionDescribeDBSnapshotAttributes: t.procedure
    .input(
      type({
        DBSnapshotIdentifier: 'string',
        Action: "'DescribeDBSnapshotAttributes'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeDBSnapshotAttributes: t.procedure
    .input(type({ Action: "'DescribeDBSnapshotAttributes'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
