import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBSnapshotRouter = t.router({
  getActionDeleteDBSnapshot: t.procedure
    .input(
      type({
        DBSnapshotIdentifier: 'string',
        Action: "'DeleteDBSnapshot'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBSnapshot: t.procedure
    .input(type({ Action: "'DeleteDBSnapshot'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
