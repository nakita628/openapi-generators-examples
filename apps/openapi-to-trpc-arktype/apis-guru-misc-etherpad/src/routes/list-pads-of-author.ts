import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const listPadsOfAuthorRouter = t.router({
  getListPadsOfAuthor: t.procedure
    .input(type({ 'authorID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postListPadsOfAuthor: t.procedure
    .input(type({ 'authorID?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'padIDs?': 'string[]' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
