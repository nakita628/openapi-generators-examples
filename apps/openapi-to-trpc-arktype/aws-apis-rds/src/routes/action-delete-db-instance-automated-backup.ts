import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBInstanceAutomatedBackupRouter = t.router({
  getActionDeleteDBInstanceAutomatedBackup: t.procedure
    .input(
      type({
        'DbiResourceId?': 'string',
        'DBInstanceAutomatedBackupsArn?': 'string',
        Action: "'DeleteDBInstanceAutomatedBackup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBInstanceAutomatedBackup: t.procedure
    .input(type({ Action: "'DeleteDBInstanceAutomatedBackup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
