import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const createAuthorIfNotExistsForRouter = t.router({
  getCreateAuthorIfNotExistsFor: t.procedure
    .input(type({ 'authorMapper?': 'string', 'name?': 'string' }))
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
  postCreateAuthorIfNotExistsFor: t.procedure
    .input(type({ 'authorMapper?': 'string', 'name?': 'string' }))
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
