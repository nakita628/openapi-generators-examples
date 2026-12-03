import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageResponseSchema, SendMessageRequestBodySchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(SendMessageRequestBodySchema)
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMessagesMessageID: t.procedure
    .input(type({ MessageID: 'string', status: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
