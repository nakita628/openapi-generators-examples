import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStopDBInstanceRouter = t.router({
  getActionStopDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        'DBSnapshotIdentifier?': 'string',
        Action: "'StopDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStopDBInstance: t.procedure
    .input(type({ Action: "'StopDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
