import { initTRPC, TRPCError } from '@trpc/server'
import { StoredValueIssueRequestSchema, StoredValueIssueResponseSchema } from '../components'

const t = initTRPC.create()

export const issueRouter = t.router({
  postIssue: t.procedure
    .input(StoredValueIssueRequestSchema)
    .output(StoredValueIssueResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
