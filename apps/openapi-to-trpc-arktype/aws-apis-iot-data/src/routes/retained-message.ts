import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetRetainedMessageResponseSchema, ListRetainedMessagesResponseSchema } from '../components'

const t = initTRPC.create()

export const retainedMessageRouter = t.router({
  getRetainedMessageTopic: t.procedure
    .input(type({ topic: 'string' }))
    .output(GetRetainedMessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRetainedMessage: t.procedure
    .input(
      type({
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 200',
      }),
    )
    .output(ListRetainedMessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
