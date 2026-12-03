import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRebalanceSlotsInGlobalReplicationGroupRouter = t.router({
  getActionRebalanceSlotsInGlobalReplicationGroup: t.procedure
    .input(
      type({
        GlobalReplicationGroupId: 'string',
        ApplyImmediately: 'boolean',
        Action: "'RebalanceSlotsInGlobalReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebalanceSlotsInGlobalReplicationGroup: t.procedure
    .input(type({ Action: "'RebalanceSlotsInGlobalReplicationGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
