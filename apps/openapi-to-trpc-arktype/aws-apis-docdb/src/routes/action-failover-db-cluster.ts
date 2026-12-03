import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionFailoverDBClusterRouter = t.router({
  getActionFailoverDBCluster: t.procedure
    .input(
      type({
        'DBClusterIdentifier?': 'string',
        'TargetDBInstanceIdentifier?': 'string',
        Action: "'FailoverDBCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionFailoverDBCluster: t.procedure
    .input(type({ Action: "'FailoverDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
