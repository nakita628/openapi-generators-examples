import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listAuthorsOfPadRouter = t.router({
  getListAuthorsOfPad: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorIDs?': 'string[]' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListAuthorsOfPad: t.procedure
    .input(type({ 'padID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorIDs?': 'string[]' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
