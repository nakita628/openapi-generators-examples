import { t, type UnwrapSchema } from 'elysia'
import {
  ActionVariableSchema,
  EmailSchema,
  GPGKeySchema,
  HookSchema,
  IssueSchema,
  OAuth2ApplicationSchema,
  OrganizationSchema,
  ProjectSchema,
  ProjectColumnSchema,
  ProjectWorkflowSchema,
  PublicKeySchema,
  RepositorySchema,
  StopWatchSchema,
  TeamSchema,
  TrackedTimeSchema,
  UserSchema,
} from '../../components/schemas'

export const UserModel = {
  getUserWorkflowJobsQuery: t.Object({
    status: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    order: t.Optional(t.String()),
  }),
  getUserRunnersQuery: t.Object({ disabled: t.Optional(t.Boolean()) }),
  getUserRunnerParams: t.Object({ runner_id: t.String() }),
  deleteUserRunnerParams: t.Object({ runner_id: t.String() }),
  updateUserRunnerParams: t.Object({ runner_id: t.String() }),
  getUserWorkflowRunsQuery: t.Object({
    event: t.Optional(t.String()),
    branch: t.Optional(t.String()),
    status: t.Optional(t.String()),
    actor: t.Optional(t.String()),
    head_sha: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  updateUserSecretParams: t.Object({ secretname: t.String() }),
  deleteUserSecretParams: t.Object({ secretname: t.String() }),
  getUserVariablesListQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getUserVariablesListResponse200: t.Array(ActionVariableSchema),
  getUserVariableParams: t.Object({ variablename: t.String() }),
  updateUserVariableParams: t.Object({ variablename: t.String() }),
  createUserVariableParams: t.Object({ variablename: t.String() }),
  deleteUserVariableParams: t.Object({ variablename: t.String() }),
  userGetOauth2ApplicationQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userGetOauth2ApplicationResponse200: t.Array(OAuth2ApplicationSchema),
  userGetOAuth2ApplicationParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userDeleteOAuth2ApplicationParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userUpdateOAuth2ApplicationParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userListBlocksQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListBlocksResponse200: t.Array(UserSchema),
  userCheckUserBlockParams: t.Object({ username: t.String() }),
  userBlockUserParams: t.Object({ username: t.String() }),
  userBlockUserQuery: t.Object({ note: t.Optional(t.String()) }),
  userUnblockUserParams: t.Object({ username: t.String() }),
  userListEmailsResponse200: t.Array(EmailSchema),
  userAddEmailResponse201: t.Array(EmailSchema),
  userCurrentListFollowersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListFollowersResponse200: t.Array(UserSchema),
  userCurrentListFollowingQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListFollowingResponse200: t.Array(UserSchema),
  userCurrentCheckFollowingParams: t.Object({ username: t.String() }),
  userCurrentPutFollowParams: t.Object({ username: t.String() }),
  userCurrentDeleteFollowParams: t.Object({ username: t.String() }),
  getVerificationTokenResponse200: t.String(),
  userCurrentListGPGKeysQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListGPGKeysResponse200: t.Array(GPGKeySchema),
  userCurrentGetGPGKeyParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentDeleteGPGKeyParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userListHooksQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListHooksResponse200: t.Array(HookSchema),
  userGetHookParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  userDeleteHookParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  userEditHookParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  userCurrentListKeysQuery: t.Object({
    fingerprint: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListKeysResponse200: t.Array(PublicKeySchema),
  userCurrentGetKeyParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentDeleteKeyParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  orgListCurrentUserOrgsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  orgListCurrentUserOrgsResponse200: t.Array(OrganizationSchema),
  userCurrentListProjectsQuery: t.Object({
    state: t.Optional(t.UnionEnum(['open', 'closed', 'all'], { default: 'open' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListProjectsResponse200: t.Array(ProjectSchema),
  userCurrentGetProjectParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentDeleteProjectParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentEditProjectParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentListProjectColumnsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentListProjectColumnsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListProjectColumnsResponse200: t.Array(ProjectColumnSchema),
  userCurrentCreateProjectColumnParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentMoveProjectColumnsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentGetProjectColumnParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    column_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentDeleteProjectColumnParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    column_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentEditProjectColumnParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    column_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentSetDefaultProjectColumnParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    column_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentListProjectColumnIssuesParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    column_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentListProjectColumnIssuesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListProjectColumnIssuesResponse200: t.Array(IssueSchema),
  userCurrentAddIssueToProjectColumnParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    column_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issue_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentRemoveIssueFromProjectColumnParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    column_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issue_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentMoveProjectIssueParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    issue_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentListProjectWorkflowsParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentListProjectWorkflowsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListProjectWorkflowsResponse200: t.Array(ProjectWorkflowSchema),
  userCurrentCreateProjectWorkflowParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentGetProjectWorkflowParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    workflow_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentDeleteProjectWorkflowParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    workflow_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentEditProjectWorkflowParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    workflow_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  userCurrentListReposQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListReposResponse200: t.Array(RepositorySchema),
  userCurrentListStarredQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListStarredResponse200: t.Array(RepositorySchema),
  userCurrentCheckStarringParams: t.Object({ owner: t.String(), repo: t.String() }),
  userCurrentPutStarParams: t.Object({ owner: t.String(), repo: t.String() }),
  userCurrentDeleteStarParams: t.Object({ owner: t.String(), repo: t.String() }),
  userGetStopWatchesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userGetStopWatchesResponse200: t.Array(StopWatchSchema),
  userCurrentListSubscriptionsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userCurrentListSubscriptionsResponse200: t.Array(RepositorySchema),
  userListTeamsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  userListTeamsResponse200: t.Array(TeamSchema),
  userCurrentTrackedTimesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    since: t.Optional(t.Date()),
    before: t.Optional(t.Date()),
  }),
  userCurrentTrackedTimesResponse200: t.Array(TrackedTimeSchema),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
