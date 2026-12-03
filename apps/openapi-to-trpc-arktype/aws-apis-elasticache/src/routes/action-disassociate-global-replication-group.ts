import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDisassociateGlobalReplicationGroupRouter = t.router({
  getActionDisassociateGlobalReplicationGroup: t.procedure
    .input(
      type({
        GlobalReplicationGroupId: 'string',
        ReplicationGroupId: 'string',
        ReplicationGroupRegion: 'string',
        Action: "'DisassociateGlobalReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDisassociateGlobalReplicationGroup: t.procedure
    .input(type({ Action: "'DisassociateGlobalReplicationGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
