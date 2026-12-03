import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStopDBInstanceAutomatedBackupsReplicationRouter = t.router({
  getActionStopDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      type({
        SourceDBInstanceArn: 'string',
        Action: "'StopDBInstanceAutomatedBackupsReplication'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBInstanceAutomatedBackupsReplication: t.procedure
    .input(type({ Action: "'StopDBInstanceAutomatedBackupsReplication'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
