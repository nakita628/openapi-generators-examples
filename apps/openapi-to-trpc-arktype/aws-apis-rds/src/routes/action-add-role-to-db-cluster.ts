import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionAddRoleToDBClusterRouter = t.router({
  getActionAddRoleToDBCluster: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        RoleArn: 'string',
        'FeatureName?': 'string',
        Action: "'AddRoleToDBCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddRoleToDBCluster: t.procedure
    .input(type({ Action: "'AddRoleToDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
