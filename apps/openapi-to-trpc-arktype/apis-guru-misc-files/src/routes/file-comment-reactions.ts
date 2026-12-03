import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FileCommentReactionEntitySchema } from '../components'

const t = initTRPC.create()

export const fileCommentReactionsRouter = t.router({
  postFileCommentReactions: t.procedure.output(FileCommentReactionEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteFileCommentReactionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
