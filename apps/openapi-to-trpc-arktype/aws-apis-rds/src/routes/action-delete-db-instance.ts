import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteDBInstanceRouter = t.router({
  getActionDeleteDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        'SkipFinalSnapshot?': 'boolean',
        'FinalDBSnapshotIdentifier?': 'string',
        'DeleteAutomatedBackups?': 'boolean',
        Action: "'DeleteDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDBInstance: t.procedure
    .input(type({ Action: "'DeleteDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
