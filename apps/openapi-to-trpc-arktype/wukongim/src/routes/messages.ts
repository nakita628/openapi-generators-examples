import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageResponseSchema, MessagesSearchRequestSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(MessagesSearchRequestSchema)
    .output(type(MessageResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
