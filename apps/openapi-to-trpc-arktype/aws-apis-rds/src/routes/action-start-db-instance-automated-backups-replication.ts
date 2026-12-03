import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStartDBInstanceAutomatedBackupsReplicationRouter = t.router({
  getActionStartDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      type({
        SourceDBInstanceArn: 'string',
        'BackupRetentionPeriod?': 'number.integer',
        'KmsKeyId?': 'string',
        'PreSignedUrl?': 'string',
        Action: "'StartDBInstanceAutomatedBackupsReplication'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartDBInstanceAutomatedBackupsReplication: t.procedure
    .input(
      type({ Action: "'StartDBInstanceAutomatedBackupsReplication'", Version: "'2014-10-31'" }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
