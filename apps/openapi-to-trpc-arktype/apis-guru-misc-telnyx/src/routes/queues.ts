import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, QueueCallSchema, QueueSchema } from '../components'

const t = initTRPC.create()

export const queuesRouter = t.router({
  getQueuesQueueName: t.procedure
    .input(type({ queue_name: 'string' }))
    .output(type({ 'data?': QueueSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameCalls: t.procedure
    .input(
      type({
        queue_name: 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(QueueCallSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQueuesQueueNameCallsCallControlId: t.procedure
    .input(type({ queue_name: 'string', call_control_id: 'string' }))
    .output(type({ 'data?': QueueCallSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
