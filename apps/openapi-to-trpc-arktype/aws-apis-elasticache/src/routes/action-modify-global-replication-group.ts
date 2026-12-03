import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionModifyGlobalReplicationGroupRouter = t.router({
  getActionModifyGlobalReplicationGroup: t.procedure
    .input(
      type({
        GlobalReplicationGroupId: 'string',
        ApplyImmediately: 'boolean',
        'CacheNodeType?': 'string',
        'EngineVersion?': 'string',
        'CacheParameterGroupName?': 'string',
        'GlobalReplicationGroupDescription?': 'string',
        'AutomaticFailoverEnabled?': 'boolean',
        Action: "'ModifyGlobalReplicationGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyGlobalReplicationGroup: t.procedure
    .input(type({ Action: "'ModifyGlobalReplicationGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
