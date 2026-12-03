import { t, type UnwrapSchema } from 'elysia'

export const WorkspacesModel = {
  getWorkspacesByWorkspaceParams: t.Object({ workspace: t.String() }),
  postWorkspacesByWorkspaceCodesearchParams: t.Object({ workspace: t.String() }),
  list_workspace_hooksParams: t.Object({ workspace: t.String() }),
  create_workspace_hookParams: t.Object({ workspace: t.String() }),
  get_workspace_hookParams: t.Object({ workspace: t.String(), uid: t.String() }),
  update_workspace_hookParams: t.Object({ workspace: t.String(), uid: t.String() }),
  delete_workspace_hookParams: t.Object({ workspace: t.String(), uid: t.String() }),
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
  getWorkspaceRunnersParams: t.Object({ workspace: t.String() }),
  createWorkspaceRunnerParams: t.Object({ workspace: t.String() }),
  getWorkspaceRunnerParams: t.Object({ workspace: t.String(), runner_uuid: t.String() }),
  updateWorkspaceRunnerParams: t.Object({ workspace: t.String(), runner_uuid: t.String() }),
  deleteWorkspaceRunnerParams: t.Object({ workspace: t.String(), runner_uuid: t.String() }),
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
  getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slugParams: t.Object({
    group_slug: t.String(),
    project_key: t.String(),
    workspace: t.String(),
  }),
  putWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slugParams: t.Object({
    group_slug: t.String(),
    project_key: t.String(),
    workspace: t.String(),
  }),
  deleteWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slugParams:
    t.Object({ group_slug: t.String(), project_key: t.String(), workspace: t.String() }),
  getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersParams: t.Object({
    project_key: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_idParams:
    t.Object({ project_key: t.String(), selected_user_id: t.String(), workspace: t.String() }),
  putWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_idParams:
    t.Object({ project_key: t.String(), selected_user_id: t.String(), workspace: t.String() }),
  deleteWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_idParams:
    t.Object({ project_key: t.String(), selected_user_id: t.String(), workspace: t.String() }),
  getWorkspacesByWorkspacePullrequestsBySelected_userParams: t.Object({
    selected_user: t.String(),
    workspace: t.String(),
  }),
  getWorkspacesByWorkspacePullrequestsBySelected_userQuery: t.Object({
    state: t.Optional(
      t.UnionEnum(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'], { default: undefined }),
    ),
  }),
  getWorkspacesByWorkspaceSettingsGpgPublicKeyParams: t.Object({ workspace: t.String() }),
} as const

export type WorkspacesModel = {
  [k in keyof typeof WorkspacesModel]: UnwrapSchema<(typeof WorkspacesModel)[k]>
}
