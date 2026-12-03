import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IssueSchema, PageInfoSchema } from '../components'

const t = initTRPC.create()

export const issueRouter = t.router({
  getIssue: t.procedure
    .input(
      type({
        'take?': 'number | null',
        'skip?': 'number | null',
        'sort?': "'added' | 'modified'",
        'filter?': "'all' | 'open' | 'resolved'",
        'requestedBy?': 'number | null',
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(IssueSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssue: t.procedure
    .input(type({ 'issueType?': 'number', 'message?': 'string', 'mediaId?': 'number' }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueCount: t.procedure
    .output(
      type({
        'total?': 'number',
        'video?': 'number',
        'audio?': 'number',
        'subtitles?': 'number',
        'others?': 'number',
        'open?': 'number',
        'closed?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIssueIssueId: t.procedure
    .input(type({ issueId: 'number' }))
    .output(IssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIssueIssueId: t.procedure.input(type({ issueId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIssueIssueIdComment: t.procedure
    .input(type({ issueId: 'number', message: 'string' }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIssueIssueIdStatus: t.procedure
    .input(type({ issueId: 'string', status: "'open' | 'resolved'" }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
