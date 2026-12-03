import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDescribeValidDBInstanceModificationsRouter = t.router({
  getActionDescribeValidDBInstanceModifications: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        Action: "'DescribeValidDBInstanceModifications'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeValidDBInstanceModifications: t.procedure
    .input(type({ Action: "'DescribeValidDBInstanceModifications'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
