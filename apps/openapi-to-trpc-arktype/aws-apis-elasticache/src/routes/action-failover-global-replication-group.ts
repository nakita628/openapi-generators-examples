import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionFailoverGlobalReplicationGroupRouter = t.router({
  getActionFailoverGlobalReplicationGroup: t.procedure
    .input(
      type({
        GlobalReplicationGroupId: 'string',
        PrimaryRegion: 'string',
        PrimaryReplicationGroupId: 'string',
        Action: "'FailoverGlobalReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverGlobalReplicationGroup: t.procedure
    .input(type({ Action: "'FailoverGlobalReplicationGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
