import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteSnapshotRouter = t.router({
  getActionDeleteSnapshot: t.procedure
    .input(type({ SnapshotName: 'string', Action: "'DeleteSnapshot'", Version: "'2015-02-02'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSnapshot: t.procedure
    .input(type({ Action: "'DeleteSnapshot'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
