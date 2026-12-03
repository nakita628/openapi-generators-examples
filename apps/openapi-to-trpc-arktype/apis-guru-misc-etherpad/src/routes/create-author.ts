import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const createAuthorRouter = t.router({
  getCreateAuthor: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorID?': 'string' }),
        'message?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateAuthor: t.procedure
    .input(type({ 'name?': 'string' }))
    .output(
      type({
        'code?': 'number.integer',
        'data?': type({ 'authorID?': 'string' }),
        'message?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
