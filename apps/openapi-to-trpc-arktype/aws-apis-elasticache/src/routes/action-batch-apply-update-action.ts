import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchApplyUpdateActionRouter = t.router({
  getActionBatchApplyUpdateAction: t.procedure
    .input(
      type({
        'ReplicationGroupIds?': type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        'CacheClusterIds?': type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ServiceUpdateName: 'string',
        Action: "'BatchApplyUpdateAction'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchApplyUpdateAction: t.procedure
    .input(type({ Action: "'BatchApplyUpdateAction'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
