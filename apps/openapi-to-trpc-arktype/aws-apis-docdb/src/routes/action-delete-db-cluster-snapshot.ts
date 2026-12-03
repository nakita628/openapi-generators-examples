import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBClusterSnapshotRouter = t.router({
  getActionDeleteDBClusterSnapshot: t.procedure
    .input(
      type({
        DBClusterSnapshotIdentifier: 'string',
        Action: "'DeleteDBClusterSnapshot'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterSnapshot: t.procedure
    .input(type({ Action: "'DeleteDBClusterSnapshot'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
