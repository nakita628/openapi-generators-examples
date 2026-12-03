import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheSubnetGroupRouter = t.router({
  getActionModifyCacheSubnetGroup: t.procedure
    .input(
      type({
        CacheSubnetGroupName: 'string',
        'CacheSubnetGroupDescription?': 'string',
        'SubnetIds?': type(type(StringSchema).and('unknown')).array(),
        Action: "'ModifyCacheSubnetGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheSubnetGroup: t.procedure
    .input(type({ Action: "'ModifyCacheSubnetGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
