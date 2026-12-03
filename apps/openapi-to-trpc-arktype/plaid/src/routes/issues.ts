import { initTRPC, TRPCError } from '@trpc/server'
import {
  IssuesGetRequestSchema,
  IssuesGetResponseSchema,
  IssuesSearchRequestSchema,
  IssuesSearchResponseSchema,
  IssuesSubscribeRequestSchema,
  IssuesSubscribeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const issuesRouter = t.router({
  postIssuesSearch: t.procedure
    .input(IssuesSearchRequestSchema)
    .output(IssuesSearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssuesGet: t.procedure
    .input(IssuesGetRequestSchema)
    .output(IssuesGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssuesSubscribe: t.procedure
    .input(IssuesSubscribeRequestSchema)
    .output(IssuesSubscribeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
