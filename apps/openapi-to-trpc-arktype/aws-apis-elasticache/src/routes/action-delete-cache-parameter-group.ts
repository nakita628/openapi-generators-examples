import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDeleteCacheParameterGroupRouter = t.router({
  getActionDeleteCacheParameterGroup: t.procedure
    .input(
      type({
        CacheParameterGroupName: 'string',
        Action: "'DeleteCacheParameterGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCacheParameterGroup: t.procedure
    .input(type({ Action: "'DeleteCacheParameterGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
