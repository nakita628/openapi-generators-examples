import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBClusterAutomatedBackupRouter = t.router({
  getActionDeleteDBClusterAutomatedBackup: t.procedure
    .input(
      type({
        DbClusterResourceId: 'string',
        Action: "'DeleteDBClusterAutomatedBackup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBClusterAutomatedBackup: t.procedure
    .input(type({ Action: "'DeleteDBClusterAutomatedBackup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
