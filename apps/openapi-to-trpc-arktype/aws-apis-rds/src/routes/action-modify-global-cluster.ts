import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyGlobalClusterRouter = t.router({
  getActionModifyGlobalCluster: t.procedure
    .input(
      type({
        'GlobalClusterIdentifier?': 'string',
        'NewGlobalClusterIdentifier?': 'string',
        'DeletionProtection?': 'boolean',
        'EngineVersion?': 'string',
        'AllowMajorVersionUpgrade?': 'boolean',
        Action: "'ModifyGlobalCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyGlobalCluster: t.procedure
    .input(type({ Action: "'ModifyGlobalCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
