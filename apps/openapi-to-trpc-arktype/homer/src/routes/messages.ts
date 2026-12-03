import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageDecodedResponseSchema, MessageResponseSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessagesMessageId: t.procedure
    .input(type({ messageId: 'string' }))
    .output(MessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMessageIdDecoded: t.procedure
    .input(type({ messageId: 'string' }))
    .output(MessageDecodedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
