import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommentSchema } from '../components'

const t = initTRPC.create()

export const commentsRouter = t.router({
  getCommentsCommentId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        commentId: 'string',
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
