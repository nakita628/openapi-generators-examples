import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BranchingModelSettingsSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedProjectDeployKeysSchema,
  PaginatedProjectsSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  PaginatedWorkspaceMembershipsSchema,
  PaginatedWorkspacesSchema,
  PipelineVariableSchema,
  ProjectBranchingModelSchema,
  ProjectDeployKeySchema,
  ProjectSchema,
  SearchResultPageSchema,
  UserSchema,
  WebhookSubscriptionSchema,
  WorkspaceMembershipSchema,
  WorkspaceSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure
    .input(
      type({ 'role?': "'owner' | 'collaborator' | 'member'", 'q?': 'string', 'sort?': 'string' }),
    )
    .output(PaginatedWorkspacesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspace: t.procedure
    .input(type({ workspace: 'string' }))
    .output(WorkspaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceHooks: t.procedure
    .input(type({ workspace: 'string' }))
    .output(PaginatedWebhookSubscriptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceHooks: t.procedure
    .input(type({ workspace: 'string' }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceHooksUid: t.procedure
    .input(type({ uid: 'string', workspace: 'string' }))
    .output(WebhookSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceHooksUid: t.procedure
    .input(type({ uid: 'string', workspace: 'string' }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceHooksUid: t.procedure
    .input(type({ uid: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceMembers: t.procedure
    .input(type({ workspace: 'string' }))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceMembersMember: t.procedure
    .input(type({ member: 'string', workspace: 'string' }))
    .output(WorkspaceMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissions: t.procedure
    .input(type({ workspace: 'string', 'q?': 'string' }))
    .output(PaginatedWorkspaceMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissionsRepositories: t.procedure
    .input(type({ workspace: 'string', 'q?': 'string', 'sort?': 'string' }))
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePermissionsRepositoriesRepoSlug: t.procedure
    .input(type({ repo_slug: 'string', workspace: 'string', 'q?': 'string', 'sort?': 'string' }))
    .output(PaginatedRepositoryPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigIdentityOidcWellKnownOpenidConfiguration: t.procedure
    .input(type({ workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigIdentityOidcKeysJson: t.procedure
    .input(type({ workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigVariables: t.procedure
    .input(type({ workspace: 'string' }))
    .output(PaginatedPipelineVariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspacePipelinesConfigVariables: t.procedure
    .input(type({ workspace: 'string', body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(type({ workspace: 'string', variable_uuid: 'string' }))
    .output(PipelineVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(type({ workspace: 'string', variable_uuid: 'string', body: PipelineVariableSchema }))
    .output(PipelineVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspacePipelinesConfigVariablesVariableUuid: t.procedure
    .input(type({ workspace: 'string', variable_uuid: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjects: t.procedure
    .input(type({ workspace: 'string' }))
    .output(PaginatedProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceProjects: t.procedure
    .input(type({ workspace: 'string', body: ProjectSchema }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(type({ project_key: 'string', workspace: 'string', body: ProjectSchema }))
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKey: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyBranchingModel: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(ProjectBranchingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(BranchingModelSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyBranchingModelSettings: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(BranchingModelSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewers: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(PaginatedDefaultReviewerAndTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(type({ project_key: 'string', selected_user: 'string', workspace: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(type({ project_key: 'string', selected_user: 'string', workspace: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyDefaultReviewersSelectedUser: t.procedure
    .input(type({ project_key: 'string', selected_user: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDeployKeys: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(PaginatedProjectDeployKeysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceProjectsProjectKeyDeployKeys: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(ProjectDeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId: t.procedure
    .input(type({ key_id: 'string', project_key: 'string', workspace: 'string' }))
    .output(ProjectDeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyDeployKeysKeyId: t.procedure
    .input(type({ key_id: 'string', project_key: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceSearchCode: t.procedure
    .input(
      type({
        workspace: 'string',
        search_query: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pagelen?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SearchResultPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
