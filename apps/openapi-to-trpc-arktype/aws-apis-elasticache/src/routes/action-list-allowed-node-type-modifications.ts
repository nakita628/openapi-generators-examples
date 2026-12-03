import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListAllowedNodeTypeModificationsRouter = t.router({
  getActionListAllowedNodeTypeModifications: t.procedure
    .input(
      type({
        'CacheClusterId?': 'string',
        'ReplicationGroupId?': 'string',
        Action: "'ListAllowedNodeTypeModifications'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListAllowedNodeTypeModifications: t.procedure
    .input(type({ Action: "'ListAllowedNodeTypeModifications'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
