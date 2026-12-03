import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRemoveRoleFromDBClusterRouter = t.router({
  getActionRemoveRoleFromDBCluster: t.procedure
    .input(
      type({
        DBClusterIdentifier: 'string',
        RoleArn: 'string',
        'FeatureName?': 'string',
        Action: "'RemoveRoleFromDBCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveRoleFromDBCluster: t.procedure
    .input(type({ Action: "'RemoveRoleFromDBCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
