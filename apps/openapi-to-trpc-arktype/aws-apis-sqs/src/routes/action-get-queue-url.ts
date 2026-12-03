import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionGetQueueUrlRouter = t.router({
  getActionGetQueueUrl: t.procedure
    .input(
      type({
        QueueName: 'string',
        'QueueOwnerAWSAccountId?': 'string',
        Action: "'GetQueueUrl'",
        Version: "'2012-11-05'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetQueueUrl: t.procedure
    .input(type({ Action: "'GetQueueUrl'", Version: "'2012-11-05'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
