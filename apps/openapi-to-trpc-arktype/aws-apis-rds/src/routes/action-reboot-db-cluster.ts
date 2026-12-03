import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRebootDBClusterRouter = t.router({
  getActionRebootDBCluster: t.procedure
    .input(
      type({ DBClusterIdentifier: 'string', Action: "'RebootDBCluster'", Version: "'2014-10-31'" }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootDBCluster: t.procedure
    .input(type({ Action: "'RebootDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
