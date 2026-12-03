import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getChatHeadRouter = t.router({
  getGetChatHead: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'chatHead?': type({
            'text?': 'string',
            'time?': 'number.integer',
            'userId?': 'string',
            'userName?': 'string',
          }),
        }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetChatHead: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'chatHead?': type({
            'text?': 'string',
            'time?': 'number.integer',
            'userId?': 'string',
            'userName?': 'string',
          }),
        }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
