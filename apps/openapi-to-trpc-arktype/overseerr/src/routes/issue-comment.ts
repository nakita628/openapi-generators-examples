import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IssueCommentSchema } from '../components'

const t = initTRPC.create()

export const issueCommentRouter = t.router({
  getIssueCommentCommentId: t.procedure
    .input(type({ commentId: 'string' }))
    .output(IssueCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIssueCommentCommentId: t.procedure
    .input(type({ commentId: 'string', 'message?': 'string' }))
    .output(IssueCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueCommentCommentId: t.procedure.input(type({ commentId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
