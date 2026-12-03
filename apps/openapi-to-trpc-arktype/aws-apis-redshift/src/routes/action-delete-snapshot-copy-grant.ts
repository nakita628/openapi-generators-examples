import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteSnapshotCopyGrantRouter = t.router({
  getActionDeleteSnapshotCopyGrant: t.procedure
    .input(
      type({
        SnapshotCopyGrantName: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteSnapshotCopyGrant'",
        Version: "'2012-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSnapshotCopyGrant: t.procedure
    .input(type({ Action: "'DeleteSnapshotCopyGrant'", Version: "'2012-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
