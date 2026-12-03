import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionPromoteReadReplicaDBClusterRouter = t.router({
  getActionPromoteReadReplicaDBCluster: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        Action: "'PromoteReadReplicaDBCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPromoteReadReplicaDBCluster: t.procedure
    .input(type({ Action: "'PromoteReadReplicaDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
