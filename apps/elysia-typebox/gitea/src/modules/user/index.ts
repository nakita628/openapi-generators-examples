import { Elysia, t } from 'elysia'
import {
  APIErrorSchema,
  AccessLevelNameSchema,
  ActionRunnerSchema,
  ActionRunnerLabelSchema,
  ActionRunnersResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowRunSchema,
  ActionWorkflowRunsResponseSchema,
  ActionWorkflowStepSchema,
  AttachmentSchema,
  CreateEmailOptionSchema,
  CreateGPGKeyOptionSchema,
  CreateHookOptionSchema,
  CreateHookOptionConfigSchema,
  CreateKeyOptionSchema,
  CreateOAuth2ApplicationOptionsSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreateRepoOptionSchema,
  CreateVariableOptionSchema,
  DeleteEmailOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  EmailSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  GPGKeySchema,
  GPGKeyEmailSchema,
  HookSchema,
  InternalTrackerSchema,
  IssueSchema,
  LabelSchema,
  MilestoneSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  OAuth2ApplicationSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PermissionSchema,
  ProjectSchema,
  ProjectColumnSchema,
  ProjectWorkflowSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  PublicKeySchema,
  PullRequestMetaSchema,
  PullRequestMinimalSchema,
  PullRequestMinimalHeadSchema,
  PullRequestMinimalHeadRepoSchema,
  RepoTransferSchema,
  RepositorySchema,
  RepositoryMetaSchema,
  StateTypeSchema,
  StopWatchSchema,
  TeamSchema,
  TeamVisibilitySchema,
  TrackedTimeSchema,
  UpdateUserAvatarOptionSchema,
  UpdateVariableOptionSchema,
  UserSchema,
  UserSettingsSchema,
  UserSettingsOptionsSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    APIError: APIErrorSchema,
    AccessLevelName: AccessLevelNameSchema,
    ActionRunner: ActionRunnerSchema,
    ActionRunnerLabel: ActionRunnerLabelSchema,
    ActionRunnersResponse: ActionRunnersResponseSchema,
    ActionVariable: ActionVariableSchema,
    ActionWorkflowJob: ActionWorkflowJobSchema,
    ActionWorkflowJobsResponse: ActionWorkflowJobsResponseSchema,
    ActionWorkflowRun: ActionWorkflowRunSchema,
    ActionWorkflowRunsResponse: ActionWorkflowRunsResponseSchema,
    ActionWorkflowStep: ActionWorkflowStepSchema,
    Attachment: AttachmentSchema,
    CreateEmailOption: CreateEmailOptionSchema,
    CreateGPGKeyOption: CreateGPGKeyOptionSchema,
    CreateHookOption: CreateHookOptionSchema,
    CreateHookOptionConfig: CreateHookOptionConfigSchema,
    CreateKeyOption: CreateKeyOptionSchema,
    CreateOAuth2ApplicationOptions: CreateOAuth2ApplicationOptionsSchema,
    CreateOrUpdateSecretOption: CreateOrUpdateSecretOptionSchema,
    CreateProjectColumnOption: CreateProjectColumnOptionSchema,
    CreateProjectOption: CreateProjectOptionSchema,
    CreateProjectWorkflowOption: CreateProjectWorkflowOptionSchema,
    CreateRepoOption: CreateRepoOptionSchema,
    CreateVariableOption: CreateVariableOptionSchema,
    DeleteEmailOption: DeleteEmailOptionSchema,
    EditActionRunnerOption: EditActionRunnerOptionSchema,
    EditHookOption: EditHookOptionSchema,
    EditProjectColumnOption: EditProjectColumnOptionSchema,
    EditProjectOption: EditProjectOptionSchema,
    EditProjectWorkflowOption: EditProjectWorkflowOptionSchema,
    Email: EmailSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    GPGKey: GPGKeySchema,
    GPGKeyEmail: GPGKeyEmailSchema,
    Hook: HookSchema,
    InternalTracker: InternalTrackerSchema,
    Issue: IssueSchema,
    Label: LabelSchema,
    Milestone: MilestoneSchema,
    MoveProjectColumnsOption: MoveProjectColumnsOptionSchema,
    MoveProjectIssueOption: MoveProjectIssueOptionSchema,
    OAuth2Application: OAuth2ApplicationSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    Permission: PermissionSchema,
    Project: ProjectSchema,
    ProjectColumn: ProjectColumnSchema,
    ProjectWorkflow: ProjectWorkflowSchema,
    ProjectWorkflowActions: ProjectWorkflowActionsSchema,
    ProjectWorkflowFilters: ProjectWorkflowFiltersSchema,
    PublicKey: PublicKeySchema,
    PullRequestMeta: PullRequestMetaSchema,
    PullRequestMinimal: PullRequestMinimalSchema,
    PullRequestMinimalHead: PullRequestMinimalHeadSchema,
    PullRequestMinimalHeadRepo: PullRequestMinimalHeadRepoSchema,
    RepoTransfer: RepoTransferSchema,
    Repository: RepositorySchema,
    RepositoryMeta: RepositoryMetaSchema,
    StateType: StateTypeSchema,
    StopWatch: StopWatchSchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    TrackedTime: TrackedTimeSchema,
    UpdateUserAvatarOption: UpdateUserAvatarOptionSchema,
    UpdateVariableOption: UpdateVariableOptionSchema,
    User: UserSchema,
    UserSettings: UserSettingsSchema,
    UserSettingsOptions: UserSettingsOptionsSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
  })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'User' },
    detail: {
      tags: ['user'],
      summary: 'Get the authenticated user',
      operationId: 'userGetCurrent',
    },
  })
  .get('/user/actions/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserWorkflowJobsQuery,
    response: { 200: 'ActionWorkflowJobsResponse', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Get workflow jobs', operationId: 'getUserWorkflowJobs' },
  })
  .get('/user/actions/runners', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserRunnersQuery,
    response: { 200: 'ActionRunnersResponse', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Get user-level runners', operationId: 'getUserRunners' },
  })
  .post('/user/actions/runners/registration-token', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['user'],
      summary: "Get a user's actions runner registration token",
      operationId: 'userCreateRunnerRegistrationToken',
    },
  })
  .get('/user/actions/runners/:runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserRunnerParams,
    response: { 200: 'ActionRunner', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Get a user-level runner', operationId: 'getUserRunner' },
  })
  .delete('/user/actions/runners/:runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserRunnerParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Delete a user-level runner',
      operationId: 'deleteUserRunner',
    },
  })
  .patch('/user/actions/runners/:runner_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.updateUserRunnerParams,
    body: 'EditActionRunnerOption',
    response: { 200: 'ActionRunner', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Update a user-level runner',
      operationId: 'updateUserRunner',
    },
  })
  .get('/user/actions/runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserWorkflowRunsQuery,
    response: { 200: 'ActionWorkflowRunsResponse', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Get workflow runs', operationId: 'getUserWorkflowRuns' },
  })
  .put('/user/actions/secrets/:secretname', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.updateUserSecretParams,
    body: 'CreateOrUpdateSecretOption',
    response: { 201: t.Void(), 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Create or Update a secret value in a user scope',
      operationId: 'updateUserSecret',
    },
  })
  .delete('/user/actions/secrets/:secretname', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserSecretParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Delete a secret in a user scope',
      operationId: 'deleteUserSecret',
    },
  })
  .get('/user/actions/variables', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserVariablesListQuery,
    response: { 200: UserModel.getUserVariablesListResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Get the user-level list of variables which is created by current doer',
      operationId: 'getUserVariablesList',
    },
  })
  .get('/user/actions/variables/:variablename', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserVariableParams,
    response: { 200: 'ActionVariable', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Get a user-level variable which is created by current doer',
      operationId: 'getUserVariable',
    },
  })
  .put('/user/actions/variables/:variablename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.updateUserVariableParams,
    body: 'UpdateVariableOption',
    response: { 201: t.Void(), 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Update a user-level variable which is created by current doer',
      operationId: 'updateUserVariable',
    },
  })
  .post('/user/actions/variables/:variablename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.createUserVariableParams,
    body: 'CreateVariableOption',
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Create a user-level variable',
      operationId: 'createUserVariable',
    },
  })
  .delete('/user/actions/variables/:variablename', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.deleteUserVariableParams,
    response: { 201: t.Void(), 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Delete a user-level variable which is created by current doer',
      operationId: 'deleteUserVariable',
    },
  })
  .get('/user/applications/oauth2', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userGetOauth2ApplicationQuery,
    response: { 200: UserModel.userGetOauth2ApplicationResponse200 },
    detail: {
      tags: ['user'],
      summary: "List the authenticated user's oauth2 applications",
      operationId: 'userGetOauth2Application',
    },
  })
  .post('/user/applications/oauth2', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOAuth2ApplicationOptions',
    response: { 201: 'OAuth2Application', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'creates a new OAuth2 application',
      operationId: 'userCreateOAuth2Application',
    },
  })
  .get('/user/applications/oauth2/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userGetOAuth2ApplicationParams,
    response: { 200: 'OAuth2Application', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'get an OAuth2 Application',
      operationId: 'userGetOAuth2Application',
    },
  })
  .delete('/user/applications/oauth2/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userDeleteOAuth2ApplicationParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'delete an OAuth2 Application',
      operationId: 'userDeleteOAuth2Application',
    },
  })
  .patch('/user/applications/oauth2/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userUpdateOAuth2ApplicationParams,
    body: 'CreateOAuth2ApplicationOptions',
    response: { 200: 'OAuth2Application', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'update an OAuth2 Application, this includes regenerating the client secret',
      operationId: 'userUpdateOAuth2Application',
    },
  })
  .post('/user/avatar', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateUserAvatarOption',
    response: { 204: t.Void() },
    detail: { tags: ['user'], summary: 'Update Avatar', operationId: 'userUpdateAvatar' },
  })
  .delete('/user/avatar', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['user'], summary: 'Delete Avatar', operationId: 'userDeleteAvatar' },
  })
  .get('/user/blocks', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userListBlocksQuery,
    response: { 200: UserModel.userListBlocksResponse200 },
    detail: {
      tags: ['user'],
      summary: 'List users blocked by the authenticated user',
      operationId: 'userListBlocks',
    },
  })
  .get('/user/blocks/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCheckUserBlockParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Check if a user is blocked by the authenticated user',
      operationId: 'userCheckUserBlock',
    },
  })
  .put('/user/blocks/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.userBlockUserParams,
    query: UserModel.userBlockUserQuery,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['user'], summary: 'Block a user', operationId: 'userBlockUser' },
  })
  .delete('/user/blocks/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userUnblockUserParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['user'], summary: 'Unblock a user', operationId: 'userUnblockUser' },
  })
  .get('/user/emails', () => { throw new Error('Not implemented') }, {
    response: { 200: UserModel.userListEmailsResponse200 },
    detail: {
      tags: ['user'],
      summary: "List the authenticated user's email addresses",
      operationId: 'userListEmails',
    },
  })
  .post('/user/emails', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateEmailOption',
    response: { 201: UserModel.userAddEmailResponse201, default: 'APIError' },
    detail: { tags: ['user'], summary: 'Add email addresses', operationId: 'userAddEmail' },
  })
  .delete('/user/emails', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteEmailOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['user'], summary: 'Delete email addresses', operationId: 'userDeleteEmail' },
  })
  .get('/user/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentListFollowersQuery,
    response: { 200: UserModel.userCurrentListFollowersResponse200 },
    detail: {
      tags: ['user'],
      summary: "List the authenticated user's followers",
      operationId: 'userCurrentListFollowers',
    },
  })
  .get('/user/following', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentListFollowingQuery,
    response: { 200: UserModel.userCurrentListFollowingResponse200 },
    detail: {
      tags: ['user'],
      summary: 'List the users that the authenticated user is following',
      operationId: 'userCurrentListFollowing',
    },
  })
  .get('/user/following/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentCheckFollowingParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Check whether a user is followed by the authenticated user',
      operationId: 'userCurrentCheckFollowing',
    },
  })
  .put('/user/following/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentPutFollowParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['user'], summary: 'Follow a user', operationId: 'userCurrentPutFollow' },
  })
  .delete('/user/following/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentDeleteFollowParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['user'], summary: 'Unfollow a user', operationId: 'userCurrentDeleteFollow' },
  })
  .get('/user/gpg_key_token', () => { throw new Error('Not implemented') }, {
    response: { 200: UserModel.getVerificationTokenResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Get a Token to verify',
      operationId: 'getVerificationToken',
    },
  })
  .post('/user/gpg_key_verify', () => { throw new Error('Not implemented') }, {
    response: { 201: 'GPGKey', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Verify a GPG key', operationId: 'userVerifyGPGKey' },
  })
  .get('/user/gpg_keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentListGPGKeysQuery,
    response: { 200: UserModel.userCurrentListGPGKeysResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List the authenticated user's GPG keys",
      operationId: 'userCurrentListGPGKeys',
    },
  })
  .post('/user/gpg_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateGPGKeyOption',
    response: { 201: 'GPGKey', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Create a GPG key', operationId: 'userCurrentPostGPGKey' },
  })
  .get('/user/gpg_keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentGetGPGKeyParams,
    response: { 200: 'GPGKey', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Get a GPG key', operationId: 'userCurrentGetGPGKey' },
  })
  .delete('/user/gpg_keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentDeleteGPGKeyParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['user'], summary: 'Remove a GPG key', operationId: 'userCurrentDeleteGPGKey' },
  })
  .get('/user/hooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userListHooksQuery,
    response: { 200: UserModel.userListHooksResponse200 },
    detail: {
      tags: ['user'],
      summary: "List the authenticated user's webhooks",
      operationId: 'userListHooks',
    },
  })
  .post('/user/hooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateHookOption',
    response: { 201: 'Hook' },
    detail: { tags: ['user'], summary: 'Create a hook', operationId: 'userCreateHook' },
  })
  .get('/user/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userGetHookParams,
    response: { 200: 'Hook' },
    detail: { tags: ['user'], summary: 'Get a hook', operationId: 'userGetHook' },
  })
  .delete('/user/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userDeleteHookParams,
    response: { 204: t.Void() },
    detail: { tags: ['user'], summary: 'Delete a hook', operationId: 'userDeleteHook' },
  })
  .patch('/user/hooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userEditHookParams,
    body: 'EditHookOption',
    response: { 200: 'Hook' },
    detail: { tags: ['user'], summary: 'Update a hook', operationId: 'userEditHook' },
  })
  .get('/user/keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentListKeysQuery,
    response: { 200: UserModel.userCurrentListKeysResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List the authenticated user's public keys",
      operationId: 'userCurrentListKeys',
    },
  })
  .post('/user/keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateKeyOption',
    response: { 201: 'PublicKey', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Create a public key', operationId: 'userCurrentPostKey' },
  })
  .get('/user/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentGetKeyParams,
    response: { 200: 'PublicKey', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Get a public key', operationId: 'userCurrentGetKey' },
  })
  .delete('/user/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentDeleteKeyParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['user'], summary: 'Delete a public key', operationId: 'userCurrentDeleteKey' },
  })
  .get('/user/orgs', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.orgListCurrentUserOrgsQuery,
    response: { 200: UserModel.orgListCurrentUserOrgsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List the current user's organizations",
      operationId: 'orgListCurrentUserOrgs',
    },
  })
  .get('/user/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentListProjectsQuery,
    response: { 200: UserModel.userCurrentListProjectsResponse200 },
    detail: {
      tags: ['user'],
      summary: 'List your projects',
      operationId: 'userCurrentListProjects',
    },
  })
  .post('/user/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateProjectOption',
    response: { 201: 'Project', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Create a project owned by the authenticated user',
      operationId: 'userCurrentCreateProject',
    },
  })
  .get('/user/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentGetProjectParams,
    response: { 200: 'Project', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Get a project', operationId: 'userCurrentGetProject' },
  })
  .delete('/user/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentDeleteProjectParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Delete a project',
      operationId: 'userCurrentDeleteProject',
    },
  })
  .patch('/user/projects/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentEditProjectParams,
    body: 'EditProjectOption',
    response: { 200: 'Project', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Edit a project', operationId: 'userCurrentEditProject' },
  })
  .get('/user/projects/:id/columns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentListProjectColumnsParams,
    query: UserModel.userCurrentListProjectColumnsQuery,
    response: { 200: UserModel.userCurrentListProjectColumnsResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List a project's columns",
      operationId: 'userCurrentListProjectColumns',
    },
  })
  .post('/user/projects/:id/columns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentCreateProjectColumnParams,
    body: 'CreateProjectColumnOption',
    response: { 201: 'ProjectColumn', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Create a column in a project',
      operationId: 'userCurrentCreateProjectColumn',
    },
  })
  .post('/user/projects/:id/columns/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentMoveProjectColumnsParams,
    body: 'MoveProjectColumnsOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "Reorder a project's columns",
      description:
        'Reorders every column of the project at once. The body lists all column IDs in their new order.',
      operationId: 'userCurrentMoveProjectColumns',
    },
  })
  .get('/user/projects/:id/columns/:column_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentGetProjectColumnParams,
    response: { 200: 'ProjectColumn', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Get a project column',
      operationId: 'userCurrentGetProjectColumn',
    },
  })
  .delete('/user/projects/:id/columns/:column_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentDeleteProjectColumnParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Delete a project column',
      description:
        'The default column cannot be deleted while it is still the column new issues land in.',
      operationId: 'userCurrentDeleteProjectColumn',
    },
  })
  .patch('/user/projects/:id/columns/:column_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentEditProjectColumnParams,
    body: 'EditProjectColumnOption',
    response: { 200: 'ProjectColumn', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Edit a project column',
      operationId: 'userCurrentEditProjectColumn',
    },
  })
  .post('/user/projects/:id/columns/:column_id/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentSetDefaultProjectColumnParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "Set a project's default column",
      description: 'The default column is where newly assigned issues land.',
      operationId: 'userCurrentSetDefaultProjectColumn',
    },
  })
  .get('/user/projects/:id/columns/:column_id/issues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentListProjectColumnIssuesParams,
    query: UserModel.userCurrentListProjectColumnIssuesQuery,
    response: { 200: UserModel.userCurrentListProjectColumnIssuesResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'List the issues in a project column',
      operationId: 'userCurrentListProjectColumnIssues',
    },
  })
  .post('/user/projects/:id/columns/:column_id/issues/:issue_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentAddIssueToProjectColumnParams,
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Add an issue to a project column',
      description:
        'Assigns the issue to the project if it is not a member yet, then places it in the column.',
      operationId: 'userCurrentAddIssueToProjectColumn',
    },
  })
  .delete('/user/projects/:id/columns/:column_id/issues/:issue_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentRemoveIssueFromProjectColumnParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Remove an issue from a project column',
      operationId: 'userCurrentRemoveIssueFromProjectColumn',
    },
  })
  .post('/user/projects/:id/issues/:issue_id/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentMoveProjectIssueParams,
    body: 'MoveProjectIssueOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "Move an issue between a project's columns",
      operationId: 'userCurrentMoveProjectIssue',
    },
  })
  .get('/user/projects/:id/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentListProjectWorkflowsParams,
    query: UserModel.userCurrentListProjectWorkflowsQuery,
    response: { 200: UserModel.userCurrentListProjectWorkflowsResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: "List a project's workflows",
      operationId: 'userCurrentListProjectWorkflows',
    },
  })
  .post('/user/projects/:id/workflows', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentCreateProjectWorkflowParams,
    body: 'CreateProjectWorkflowOption',
    response: { 201: 'ProjectWorkflow', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Create a project workflow',
      operationId: 'userCurrentCreateProjectWorkflow',
    },
  })
  .get('/user/projects/:id/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentGetProjectWorkflowParams,
    response: { 200: 'ProjectWorkflow', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Get a project workflow',
      operationId: 'userCurrentGetProjectWorkflow',
    },
  })
  .delete('/user/projects/:id/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentDeleteProjectWorkflowParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Delete a project workflow',
      operationId: 'userCurrentDeleteProjectWorkflow',
    },
  })
  .patch('/user/projects/:id/workflows/:workflow_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentEditProjectWorkflowParams,
    body: 'EditProjectWorkflowOption',
    response: { 200: 'ProjectWorkflow', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Edit a project workflow',
      operationId: 'userCurrentEditProjectWorkflow',
    },
  })
  .get('/user/repos', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentListReposQuery,
    response: { 200: UserModel.userCurrentListReposResponse200 },
    detail: {
      tags: ['user'],
      summary: 'List the repos that the authenticated user owns',
      operationId: 'userCurrentListRepos',
    },
  })
  .post('/user/repos', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateRepoOption',
    response: { 201: 'Repository', default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Create a repository',
      operationId: 'createCurrentUserRepo',
    },
  })
  .get('/user/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserSettings' },
    detail: { tags: ['user'], summary: 'Get user settings', operationId: 'getUserSettings' },
  })
  .patch('/user/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserSettingsOptions',
    response: { 200: 'UserSettings', default: 'APIError' },
    detail: { tags: ['user'], summary: 'Update user settings', operationId: 'updateUserSettings' },
  })
  .get('/user/starred', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentListStarredQuery,
    response: { 200: UserModel.userCurrentListStarredResponse200, default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'The repos that the authenticated user has starred',
      operationId: 'userCurrentListStarred',
    },
  })
  .get('/user/starred/:owner/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentCheckStarringParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Whether the authenticated is starring the repo',
      operationId: 'userCurrentCheckStarring',
    },
  })
  .put('/user/starred/:owner/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentPutStarParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['user'], summary: 'Star the given repo', operationId: 'userCurrentPutStar' },
  })
  .delete('/user/starred/:owner/:repo', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.userCurrentDeleteStarParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['user'],
      summary: 'Unstar the given repo',
      operationId: 'userCurrentDeleteStar',
    },
  })
  .get('/user/stopwatches', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userGetStopWatchesQuery,
    response: { 200: UserModel.userGetStopWatchesResponse200 },
    detail: {
      tags: ['user'],
      summary: 'Get list of all existing stopwatches',
      operationId: 'userGetStopWatches',
    },
  })
  .get('/user/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentListSubscriptionsQuery,
    response: { 200: UserModel.userCurrentListSubscriptionsResponse200 },
    detail: {
      tags: ['user'],
      summary: 'List repositories watched by the authenticated user',
      operationId: 'userCurrentListSubscriptions',
    },
  })
  .get('/user/teams', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userListTeamsQuery,
    response: { 200: UserModel.userListTeamsResponse200 },
    detail: {
      tags: ['user'],
      summary: 'List all the teams a user belongs to',
      operationId: 'userListTeams',
    },
  })
  .get('/user/times', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.userCurrentTrackedTimesQuery,
    response: { 200: UserModel.userCurrentTrackedTimesResponse200 },
    detail: {
      tags: ['user'],
      summary: "List the current user's tracked times",
      operationId: 'userCurrentTrackedTimes',
    },
  })
