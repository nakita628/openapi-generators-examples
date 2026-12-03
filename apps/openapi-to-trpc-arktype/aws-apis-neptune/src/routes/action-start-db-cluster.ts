import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStartDBClusterRouter = t.router({
  getActionStartDBCluster: t.procedure
    .input(
      type({ DBClusterIdentifier: 'string', Action: "'StartDBCluster'", Version: "'2014-10-31'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartDBCluster: t.procedure
    .input(type({ Action: "'StartDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
