import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterNameValueSchema } from '../components'

const t = initTRPC.create()

export const ActionResetCacheParameterGroupRouter = t.router({
  getActionResetCacheParameterGroup: t.procedure
    .input(
      type({
        CacheParameterGroupName: 'string',
        'ResetAllParameters?': 'boolean',
        'ParameterNameValues?': type(type(ParameterNameValueSchema).and('unknown')).array(),
        Action: "'ResetCacheParameterGroup'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetCacheParameterGroup: t.procedure
    .input(type({ Action: "'ResetCacheParameterGroup'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
