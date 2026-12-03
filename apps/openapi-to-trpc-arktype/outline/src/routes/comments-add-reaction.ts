import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const commentsAddReactionRouter = t.router({
  postCommentsAddReaction: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the comment.'),
        emoji: type('string').describe('A native emoji to react with, for example `😄`.'),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
