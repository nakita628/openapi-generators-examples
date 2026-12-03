import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStopDBClusterRouter = t.router({
  getActionStopDBCluster: t.procedure
    .input(
      type({ DBClusterIdentifier: 'string', Action: "'StopDBCluster'", Version: "'2014-10-31'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBCluster: t.procedure
    .input(type({ Action: "'StopDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
