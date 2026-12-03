import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateQueueRouter = t.router({
  getActionCreateQueue: t.procedure
    .input(
      type({
        QueueName: 'string',
        'Attribute?': type({ '[string]': StringSchema }),
        'Tag?': type({ '[string]': TagValueSchema }),
        Action: "'CreateQueue'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateQueue: t.procedure
    .input(type({ Action: "'CreateQueue'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
