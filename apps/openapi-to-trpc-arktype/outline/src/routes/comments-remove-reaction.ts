import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const commentsRemoveReactionRouter = t.router({
  postCommentsRemoveReaction: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the comment.'),
        emoji: type('string').describe('The native emoji reaction to remove, for example `😄`.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
