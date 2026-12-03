import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSwitchoverReadReplicaRouter = t.router({
  getActionSwitchoverReadReplica: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        Action: "'SwitchoverReadReplica'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSwitchoverReadReplica: t.procedure
    .input(type({ Action: "'SwitchoverReadReplica'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
