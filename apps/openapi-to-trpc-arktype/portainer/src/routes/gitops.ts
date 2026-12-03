import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GitopsFileResponseSchema,
  GitopsRepositoryFilePreviewPayloadSchema,
  PortainerSourceSchema,
  SourcesConnectionTestResultSchema,
  SourcesGitAuthenticationUpdatePayloadSchema,
  SourcesGitSourceCreatePayloadSchema,
  SourcesSourceDetailSchema,
  SourcesSourceSchema,
  SourcesWorkflowSchema,
  WorkflowsStatusSummarySchema,
  WorkflowsWorkflowSchema,
} from '../components'

const t = initTRPC.create()

export const gitopsRouter = t.router({
  postGitopsRepoFilePreview: t.procedure
    .input(GitopsRepositoryFilePreviewPayloadSchema)
    .output(GitopsFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSources: t.procedure
    .input(
      type({
        'search?': 'string',
        'sort?': 'string',
        'order?': 'string',
        'start?': 'number.integer',
        'limit?': 'number.integer',
        'status?': 'string',
        'type?': "'git' | 'helm' | 'oci'",
      }),
    )
    .output(type(SourcesSourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SourcesSourceDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGitopsSourcesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'authentication?': SourcesGitAuthenticationUpdatePayloadSchema,
        'interval?': 'string',
        'name?': 'string',
        'tlsSkipVerify?': 'boolean',
        'url?': 'string',
      }),
    )
    .output(PortainerSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGitopsSourcesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putGitopsSourcesIdAccess: t.procedure
    .input(
      type({
        id: 'number.integer',
        'public?': 'boolean',
        'teams?': 'number.integer[]',
        'users?': 'number.integer[]',
      }),
    )
    .output(PortainerSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGitopsSourcesIdTest: t.procedure
    .input(
      type({
        id: 'number.integer',
        'authentication?': SourcesGitAuthenticationUpdatePayloadSchema,
        'interval?': 'string',
        'name?': 'string',
        'tlsSkipVerify?': 'boolean',
        'url?': 'string',
      }),
    )
    .output(SourcesConnectionTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesIdWorkflows: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(SourcesWorkflowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGitopsSourcesGit: t.procedure
    .input(SourcesGitSourceCreatePayloadSchema)
    .output(PortainerSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsSourcesSummary: t.procedure.output(WorkflowsStatusSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postGitopsSourcesTest: t.procedure
    .input(SourcesGitSourceCreatePayloadSchema)
    .output(SourcesConnectionTestResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflows: t.procedure
    .input(
      type({
        'search?': 'string',
        'sort?': "'name' | 'status' | 'creationDate' | 'lastSyncDate'",
        'order?': "'asc' | 'desc'",
        'start?': 'number.integer',
        'limit?': 'number.integer',
        'endpointIds?': 'number.integer[]',
        'status?': "'healthy' | 'syncing' | 'error' | 'paused' | 'unknown'",
        'type?': "'stack'",
        'platform?': "'dockerStandalone' | 'dockerSwarm' | 'kubernetes'",
      }),
    )
    .output(type(WorkflowsWorkflowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflowsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WorkflowsWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGitopsWorkflowsSummary: t.procedure.output(WorkflowsStatusSummarySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
