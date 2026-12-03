import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRemoveRoleFromDBInstanceRouter = t.router({
  getActionRemoveRoleFromDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        RoleArn: 'string',
        FeatureName: 'string',
        Action: "'RemoveRoleFromDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveRoleFromDBInstance: t.procedure
    .input(type({ Action: "'RemoveRoleFromDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
