import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStartDBInstanceRouter = t.router({
  getActionStartDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        Action: "'StartDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartDBInstance: t.procedure
    .input(type({ Action: "'StartDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
