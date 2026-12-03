import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchStopUpdateActionRouter = t.router({
  getActionBatchStopUpdateAction: t.procedure
    .input(
      type({
        'ReplicationGroupIds?': type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        'CacheClusterIds?': type(type(StringSchema).array()).and(type('unknown[] <= 20')),
        ServiceUpdateName: 'string',
        Action: "'BatchStopUpdateAction'",
        Version: "'2015-02-02'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchStopUpdateAction: t.procedure
    .input(type({ Action: "'BatchStopUpdateAction'", Version: "'2015-02-02'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
