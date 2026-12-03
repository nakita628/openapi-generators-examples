import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const appendChatMessageRouter = t.router({
  getAppendChatMessage: t.procedure
    .input(
      type({ 'padID?': 'string', 'text?': 'string', 'authorID?': 'string', 'time?': 'string' }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppendChatMessage: t.procedure
    .input(
      type({ 'padID?': 'string', 'text?': 'string', 'authorID?': 'string', 'time?': 'string' }),
    )
    .output(type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
