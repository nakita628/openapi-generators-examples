import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MessageCommentReactionEntitySchema } from '../components'

const t = initTRPC.create()

export const messageCommentReactionsRouter = t.router({
  getMessageCommentReactions: t.procedure
    .input(
      type({
        'user_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cursor?': 'string',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        message_comment_id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(MessageCommentReactionEntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageCommentReactions: t.procedure
    .output(MessageCommentReactionEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessageCommentReactionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MessageCommentReactionEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMessageCommentReactionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
