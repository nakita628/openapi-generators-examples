import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRemoveFromGlobalClusterRouter = t.router({
  getActionRemoveFromGlobalCluster: t.procedure
    .input(
      type({
        'GlobalClusterIdentifier?': 'string',
        'DbClusterIdentifier?': 'string',
        Action: "'RemoveFromGlobalCluster'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRemoveFromGlobalCluster: t.procedure
    .input(type({ Action: "'RemoveFromGlobalCluster'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
