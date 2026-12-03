import { t, type UnwrapSchema } from 'elysia'

export const WorkspacesModel = {
  getWorkspacesQuery: t.Object({
    role: t.Optional(t.UnionEnum(['owner', 'collaborator', 'member'], { default: undefined })),
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getWorkspacesByWorkspaceParams: t.Object({ workspace: t.String() }),
  getWorkspacesByWorkspaceHooksParams: t.Object({ workspace: t.String() }),
  postWorkspacesByWorkspaceHooksParams: t.Object({ workspace: t.String() }),
  getWorkspacesByWorkspaceHooksByUidParams: t.Object({ uid: t.String(), workspace: t.String() }),
  putWorkspacesByWorkspaceHooksByUidParams: t.Object({ uid: t.String(), workspace: t.String() }),
  deleteWorkspacesByWorkspaceHooksByUidParams: t.Object({ uid: t.String(), workspace: t.String() }),
  getWorkspacesByWorkspaceMembersParams: t.Object({ workspace: t.String() }),
  getWorkspacesByWorkspaceMembersByMemberParams: t.Object({
    member: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspacePermissionsParams: t.Object({ workspace: t.String() }),
  getWorkspacesByWorkspacePermissionsQuery: t.Object({ q: t.Optional(t.String()) }),
  getWorkspacesByWorkspacePermissionsRepositoriesParams: t.Object({ workspace: t.String() }),
  getWorkspacesByWorkspacePermissionsRepositoriesQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getWorkspacesByWorkspacePermissionsRepositoriesByRepo_slugParams: t.Object({
    repo_slug: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspacePermissionsRepositoriesByRepo_slugQuery: t.Object({
    q: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  getOIDCConfigurationParams: t.Object({ workspace: t.String() }),
  getOIDCKeysParams: t.Object({ workspace: t.String() }),
  getPipelineVariablesForWorkspaceParams: t.Object({ workspace: t.String() }),
  createPipelineVariableForWorkspaceParams: t.Object({ workspace: t.String() }),
  getPipelineVariableForWorkspaceParams: t.Object({
    workspace: t.String(),
    variable_uuid: t.String(),
  }),
  updatePipelineVariableForWorkspaceParams: t.Object({
    workspace: t.String(),
    variable_uuid: t.String(),
  }),
  deletePipelineVariableForWorkspaceParams: t.Object({
    workspace: t.String(),
    variable_uuid: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsParams: t.Object({ workspace: t.String() }),
  postWorkspacesByWorkspaceProjectsParams: t.Object({ workspace: t.String() }),
  getWorkspacesByWorkspaceProjectsByProject_keyParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  putWorkspacesByWorkspaceProjectsByProject_keyParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  deleteWorkspacesByWorkspaceProjectsByProject_keyParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsByProject_keyBranchingModelParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsByProject_keyBranchingModelSettingsParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  putWorkspacesByWorkspaceProjectsByProject_keyBranchingModelSettingsParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_userParams: t.Object({
    project_key: t.String(),
    selected_user: t.String(),
    workspace: t.String(),
  }),
  putWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_userParams: t.Object({
    project_key: t.String(),
    selected_user: t.String(),
    workspace: t.String(),
  }),
  deleteWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_userParams: t.Object({
    project_key: t.String(),
    selected_user: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsByProject_keyDeployKeysParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  postWorkspacesByWorkspaceProjectsByProject_keyDeployKeysParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsByProject_keyDeployKeysByKey_idParams: t.Object({
    key_id: t.String(),
    project_key: t.String(),
    workspace: t.String(),
  }),
  deleteWorkspacesByWorkspaceProjectsByProject_keyDeployKeysByKey_idParams: t.Object({
    key_id: t.String(),
    project_key: t.String(),
    workspace: t.String(),
  }),
  searchWorkspaceParams: t.Object({ workspace: t.String() }),
  searchWorkspaceQuery: t.Object({
    search_query: t.String(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    pagelen: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 10 }),
    ),
  }),
} as const

export type WorkspacesModel = {
  [k in keyof typeof WorkspacesModel]: UnwrapSchema<(typeof WorkspacesModel)[k]>
}
