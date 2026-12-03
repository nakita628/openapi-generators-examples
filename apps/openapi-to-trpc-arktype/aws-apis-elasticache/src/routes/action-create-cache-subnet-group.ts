import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCacheSubnetGroupRouter = t.router({
  getActionCreateCacheSubnetGroup: t.procedure
    .input(
      type({
        CacheSubnetGroupName: 'string',
        CacheSubnetGroupDescription: 'string',
        SubnetIds: type(type(StringSchema).and('unknown')).array(),
        'Tags?': type(type(TagSchema).and('unknown')).array(),
        Action: "'CreateCacheSubnetGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCacheSubnetGroup: t.procedure
    .input(type({ Action: "'CreateCacheSubnetGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
