import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionPromoteReadReplicaRouter = t.router({
  getActionPromoteReadReplica: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        'BackupRetentionPeriod?': 'number.integer',
        'PreferredBackupWindow?': 'string',
        Action: "'PromoteReadReplica'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPromoteReadReplica: t.procedure
    .input(type({ Action: "'PromoteReadReplica'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
