import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PaginatedAccountsSchema,
  PaginatedSnippetCommentsSchema,
  PaginatedSnippetCommitSchema,
  PaginatedSnippetsSchema,
  SnippetCommentSchema,
  SnippetCommitSchema,
  SnippetSchema,
} from '../components'

const t = initTRPC.create()

export const snippetsRouter = t.router({
  postSnippets: t.procedure
    .input(SnippetSchema)
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspace: t.procedure
    .input(type({ workspace: 'string', 'role?': "'owner' | 'contributor' | 'member'" }))
    .output(PaginatedSnippetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnippetsWorkspace: t.procedure
    .input(type({ workspace: 'string', body: SnippetSchema }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedId: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedId: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedId: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdComments: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .output(PaginatedSnippetCommentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnippetsWorkspaceEncodedIdComments: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string', body: SnippetCommentSchema }))
    .output(SnippetCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        encoded_id: 'string',
        workspace: 'string',
      }),
    )
    .output(SnippetCommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        encoded_id: 'string',
        workspace: 'string',
        body: SnippetCommentSchema,
      }),
    )
    .output(SnippetCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdCommentsCommentId: t.procedure
    .input(
      type({
        comment_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        encoded_id: 'string',
        workspace: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommits: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .output(PaginatedSnippetCommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdCommitsRevision: t.procedure
    .input(type({ encoded_id: 'string', revision: 'string', workspace: 'string' }))
    .output(SnippetCommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdFilesPath: t.procedure
    .input(type({ encoded_id: 'string', path: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdWatch: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdWatchers: t.procedure
    .input(type({ encoded_id: 'string', workspace: 'string' }))
    .output(PaginatedAccountsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(type({ encoded_id: 'string', node_id: 'string', workspace: 'string' }))
    .output(SnippetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(type({ encoded_id: 'string', node_id: 'string', workspace: 'string' }))
    .output(SnippetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnippetsWorkspaceEncodedIdNodeId: t.procedure
    .input(type({ encoded_id: 'string', node_id: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdNodeIdFilesPath: t.procedure
    .input(type({ encoded_id: 'string', node_id: 'string', path: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdRevisionDiff: t.procedure
    .input(
      type({ encoded_id: 'string', revision: 'string', workspace: 'string', 'path?': 'string' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnippetsWorkspaceEncodedIdRevisionPatch: t.procedure
    .input(type({ encoded_id: 'string', revision: 'string', workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
