import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRebootCacheClusterRouter = t.router({
  getActionRebootCacheCluster: t.procedure
    .input(
      type({
        CacheClusterId: 'string',
        CacheNodeIdsToReboot: type(type(StringSchema).and('unknown')).array(),
        Action: "'RebootCacheCluster'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRebootCacheCluster: t.procedure
    .input(type({ Action: "'RebootCacheCluster'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
