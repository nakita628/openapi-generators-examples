import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAddRoleToDBInstanceRouter = t.router({
  getActionAddRoleToDBInstance: t.procedure
    .input(
      type({
        DBInstanceIdentifier: 'string',
        RoleArn: 'string',
        FeatureName: 'string',
        Action: "'AddRoleToDBInstance'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddRoleToDBInstance: t.procedure
    .input(type({ Action: "'AddRoleToDBInstance'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
