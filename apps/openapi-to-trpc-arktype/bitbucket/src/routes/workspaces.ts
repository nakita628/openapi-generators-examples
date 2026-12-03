import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BranchingModelSettingsSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPipelineRunnersSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedProjectDeployKeysSchema,
  PaginatedProjectGroupPermissionsSchema,
  PaginatedProjectUserPermissionsSchema,
  PaginatedProjectsSchema,
  PaginatedPullrequestsSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  PaginatedWorkspaceMembershipsSchema,
  PipelineRunnerSchema,
  PipelineVariableSchema,
  ProjectBranchingModelSchema,
  ProjectDeployKeySchema,
  ProjectGroupPermissionSchema,
  ProjectSchema,
  ProjectUserPermissionSchema,
  UserSchema,
  WebhookSubscriptionSchema,
  WorkspaceMembershipSchema,
  WorkspaceSchema,
} from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspace: t.procedure
    .input(type({ workspace: 'string' }))
    .output(WorkspaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspaceCodesearch: t.procedure
    .input(type({ workspace: 'string' }))
    .mutation(() => {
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
    .input(type({ workspace: 'string', uid: 'string' }))
    .output(WebhookSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceHooksUid: t.procedure
    .input(type({ workspace: 'string', uid: 'string' }))
    .output(WebhookSubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceHooksUid: t.procedure
    .input(type({ workspace: 'string', uid: 'string' }))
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
  getWorkspacesWorkspacePipelinesConfigRunners: t.procedure
    .input(type({ workspace: 'string' }))
    .output(PaginatedPipelineRunnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspacesWorkspacePipelinesConfigRunners: t.procedure
    .input(type({ workspace: 'string' }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(type({ workspace: 'string', runner_uuid: 'string' }))
    .output(PipelineRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(type({ workspace: 'string', runner_uuid: 'string' }))
    .output(PipelineRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspacePipelinesConfigRunnersRunnerUuid: t.procedure
    .input(type({ workspace: 'string', runner_uuid: 'string' }))
    .mutation(() => {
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
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroups: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(PaginatedProjectGroupPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(type({ group_slug: 'string', project_key: 'string', workspace: 'string' }))
    .output(ProjectGroupPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(
      type({
        group_slug: 'string',
        project_key: 'string',
        workspace: 'string',
        permission: "'read' | 'write' | 'create-repo' | 'admin'",
      }),
    )
    .output(ProjectGroupPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigGroupsGroupSlug: t.procedure
    .input(type({ group_slug: 'string', project_key: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsers: t.procedure
    .input(type({ project_key: 'string', workspace: 'string' }))
    .output(PaginatedProjectUserPermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(type({ project_key: 'string', selected_user_id: 'string', workspace: 'string' }))
    .output(ProjectUserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(
      type({
        project_key: 'string',
        selected_user_id: 'string',
        workspace: 'string',
        permission: "'read' | 'write' | 'create-repo' | 'admin'",
      }),
    )
    .output(ProjectUserPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceProjectsProjectKeyPermissionsConfigUsersSelectedUserId: t.procedure
    .input(type({ project_key: 'string', selected_user_id: 'string', workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspacePullrequestsSelectedUser: t.procedure
    .input(
      type({
        selected_user: 'string',
        workspace: 'string',
        'state?': "'OPEN' | 'MERGED' | 'DECLINED' | 'SUPERSEDED'",
      }),
    )
    .output(PaginatedPullrequestsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkspacesWorkspaceSettingsGpgPublicKey: t.procedure
    .input(type({ workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
