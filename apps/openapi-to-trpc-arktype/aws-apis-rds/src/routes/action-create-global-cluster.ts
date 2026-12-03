import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionCreateGlobalClusterRouter = t.router({
  getActionCreateGlobalCluster: t.procedure
    .input(
      type({
        'GlobalClusterIdentifier?': 'string',
        'SourceDBClusterIdentifier?': 'string',
        'Engine?': 'string',
        'EngineVersion?': 'string',
        'DeletionProtection?': 'boolean',
        'DatabaseName?': 'string',
        'StorageEncrypted?': 'boolean',
        Action: "'CreateGlobalCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateGlobalCluster: t.procedure
    .input(type({ Action: "'CreateGlobalCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
