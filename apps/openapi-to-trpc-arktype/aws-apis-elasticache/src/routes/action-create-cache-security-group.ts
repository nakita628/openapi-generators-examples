import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheSecurityGroupRouter = t.router({
  getActionCreateCacheSecurityGroup: t.procedure
    .input(
      type({
        CacheSecurityGroupName: 'string',
        Description: 'string',
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateCacheSecurityGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheSecurityGroup: t.procedure
    .input(type({ Action: "'CreateCacheSecurityGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
