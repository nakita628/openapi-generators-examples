import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRebootDBInstanceRouter = t.router({
  getActionRebootDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        'ForceFailover?': 'boolean',
        Action: "'RebootDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootDBInstance: t.procedure
    .input(type({ Action: "'RebootDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
