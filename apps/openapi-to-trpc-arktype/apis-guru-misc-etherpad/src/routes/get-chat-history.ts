import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const getChatHistoryRouter = t.router({
  getGetChatHistory: t.procedure
    .input(type({ 'padID?': 'string', 'start?': 'string', 'end?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'messages?': type(
            type({
              'text?': 'string',
              'time?': 'number.integer',
              'userId?': 'string',
              'userName?': 'string',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetChatHistory: t.procedure
    .input(type({ 'padID?': 'string', 'start?': 'string', 'end?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({
          'messages?': type(
            type({
              'text?': 'string',
              'time?': 'number.integer',
              'userId?': 'string',
              'userName?': 'string',
            }),
          ).array(),
        }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
