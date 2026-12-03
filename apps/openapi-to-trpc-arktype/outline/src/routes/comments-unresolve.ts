import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const commentsUnresolveRouter = t.router({
  postCommentsUnresolve: t.procedure
    .input(type({ id: type('string.uuid').describe('Unique identifier for the comment.') }))
    .output(type({ 'data?': CommentSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
