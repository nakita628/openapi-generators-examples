import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, CommentIdSchema, GetCommentReactionsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentReactionsRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommentReactions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        commentId: type(CommentIdSchema).and(
          type('unknown').describe(
            'The ID of the comment for which you want to get reactions information.',
          ),
        ),
        'reactionUserArn?': type(ArnSchema).and(
          type('unknown').describe(
            'Optional. The Amazon Resource Name (ARN) of the user or identity for which you want to get reaction information.',
          ),
        ),
      }),
    )
    .output(GetCommentReactionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
