import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheParameterGroupRouter = t.router({
  getActionCreateCacheParameterGroup: t.procedure
    .input(
      type({
        CacheParameterGroupName: 'string',
        CacheParameterGroupFamily: 'string',
        Description: 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateCacheParameterGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheParameterGroup: t.procedure
    .input(type({ Action: "'CreateCacheParameterGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
