import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterNameValueSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyCacheParameterGroupRouter = t.router({
  getActionModifyCacheParameterGroup: t.procedure
    .input(
      type({
        CacheParameterGroupName: 'string',
        ParameterNameValues: type(type(ParameterNameValueSchema).and('unknown')).array(),
        Action: "'ModifyCacheParameterGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyCacheParameterGroup: t.procedure
    .input(type({ Action: "'ModifyCacheParameterGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
