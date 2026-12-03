import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChatCompletionRequestSchema, ToolExecuteRequestSchema } from '../components'

const t = initTRPC.create()

export const chatRouter = t.router({
  getChatTools: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postChatExecute: t.procedure
    .input(ToolExecuteRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChatCompletion: t.procedure
    .input(ChatCompletionRequestSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
