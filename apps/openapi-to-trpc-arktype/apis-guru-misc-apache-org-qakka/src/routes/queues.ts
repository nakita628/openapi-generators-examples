import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueues: t.procedure.output(ApiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQueues: t.procedure.output(ApiResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteQueuesQueueName: t.procedure
    .input(type({ queueName: 'string', 'confirm?': 'boolean' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameConfig: t.procedure
    .input(type({ queueName: 'string' }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putQueuesQueueNameConfig: t.procedure
    .input(type({ queueName: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameDataQueueMessageId: t.procedure
    .input(type({ queueName: 'string', queueMessageId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameMessages: t.procedure
    .input(type({ queueName: 'string', 'count?': 'string' }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQueuesQueueNameMessages: t.procedure
    .input(
      type({
        queueName: 'string',
        'regions?': 'string',
        'delay?': 'string',
        'expiration?': 'string',
        contentType: 'string',
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteQueuesQueueNameMessagesQueueMessageId: t.procedure
    .input(type({ queueName: 'string', queueMessageId: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
