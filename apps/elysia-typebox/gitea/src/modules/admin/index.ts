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
  BadgeSchema,
  CreateHookOptionSchema,
  CreateHookOptionConfigSchema,
  CreateKeyOptionSchema,
  CreateOrgOptionSchema,
  CreateRepoOptionSchema,
  CreateUserOptionSchema,
  CreateVariableOptionSchema,
  CronSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditUserOptionSchema,
  EmailSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  HookSchema,
  InternalTrackerSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PackageSchema,
  PermissionSchema,
  PublicKeySchema,
  PullRequestMinimalSchema,
  PullRequestMinimalHeadSchema,
  PullRequestMinimalHeadRepoSchema,
  RenameUserOptionSchema,
  RepoTransferSchema,
  RepositorySchema,
  TeamSchema,
  TeamVisibilitySchema,
  UpdateVariableOptionSchema,
  UserSchema,
  UserBadgeOptionSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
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
    Badge: BadgeSchema,
    CreateHookOption: CreateHookOptionSchema,
    CreateHookOptionConfig: CreateHookOptionConfigSchema,
    CreateKeyOption: CreateKeyOptionSchema,
    CreateOrgOption: CreateOrgOptionSchema,
    CreateRepoOption: CreateRepoOptionSchema,
    CreateUserOption: CreateUserOptionSchema,
    CreateVariableOption: CreateVariableOptionSchema,
    Cron: CronSchema,
    EditActionRunnerOption: EditActionRunnerOptionSchema,
    EditHookOption: EditHookOptionSchema,
    EditUserOption: EditUserOptionSchema,
    Email: EmailSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    Hook: HookSchema,
    InternalTracker: InternalTrackerSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    Package: PackageSchema,
    Permission: PermissionSchema,
    PublicKey: PublicKeySchema,
    PullRequestMinimal: PullRequestMinimalSchema,
    PullRequestMinimalHead: PullRequestMinimalHeadSchema,
    PullRequestMinimalHeadRepo: PullRequestMinimalHeadRepoSchema,
    RenameUserOption: RenameUserOptionSchema,
    RepoTransfer: RepoTransferSchema,
    Repository: RepositorySchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    UpdateVariableOption: UpdateVariableOptionSchema,
    User: UserSchema,
    UserBadgeOption: UserBadgeOptionSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
  })
  .get('/admin/actions/jobs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.listAdminWorkflowJobsQuery,
    response: { 200: 'ActionWorkflowJobsResponse', default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Lists all jobs', operationId: 'listAdminWorkflowJobs' },
  })
  .get('/admin/actions/runners', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getAdminRunnersQuery,
    response: { 200: 'ActionRunnersResponse', default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Get all runners', operationId: 'getAdminRunners' },
  })
  .post('/admin/actions/runners/registration-token', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['admin'],
      summary: 'Get a global actions runner registration token',
      operationId: 'adminCreateRunnerRegistrationToken',
    },
  })
  .get('/admin/actions/runners/:runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminRunnerParams,
    response: { 200: 'ActionRunner', default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Get a global runner', operationId: 'getAdminRunner' },
  })
  .delete('/admin/actions/runners/:runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminRunnerParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Delete a global runner',
      operationId: 'deleteAdminRunner',
    },
  })
  .patch('/admin/actions/runners/:runner_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.updateAdminRunnerParams,
    body: 'EditActionRunnerOption',
    response: { 200: 'ActionRunner', default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Update a global runner',
      operationId: 'updateAdminRunner',
    },
  })
  .get('/admin/actions/runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.listAdminWorkflowRunsQuery,
    response: { 200: 'ActionWorkflowRunsResponse', default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Lists all runs', operationId: 'listAdminWorkflowRuns' },
  })
  .get('/admin/actions/variables', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.getAdminVariablesListQuery,
    response: { 200: AdminModel.getAdminVariablesListResponse200, default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Get the instance-level variables list',
      operationId: 'getAdminVariablesList',
    },
  })
  .get('/admin/actions/variables/:variablename', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.getAdminVariableParams,
    response: { 200: 'ActionVariable', default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Get an instance-level variable',
      operationId: 'getAdminVariable',
    },
  })
  .put('/admin/actions/variables/:variablename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.updateAdminVariableParams,
    body: 'UpdateVariableOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Update an instance-level variable',
      operationId: 'updateAdminVariable',
    },
  })
  .post('/admin/actions/variables/:variablename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.createAdminVariableParams,
    body: 'CreateVariableOption',
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Create an instance-level variable',
      operationId: 'createAdminVariable',
    },
  })
  .delete('/admin/actions/variables/:variablename', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.deleteAdminVariableParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Delete an instance-level variable',
      operationId: 'deleteAdminVariable',
    },
  })
  .get('/admin/cron', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminCronListQuery,
    response: { 200: AdminModel.adminCronListResponse200, default: 'APIError' },
    detail: { tags: ['admin'], summary: 'List cron tasks', operationId: 'adminCronList' },
  })
  .post('/admin/cron/:task', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCronRunParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Run cron task', operationId: 'adminCronRun' },
  })
  .get('/admin/emails', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminGetAllEmailsQuery,
    response: { 200: AdminModel.adminGetAllEmailsResponse200, default: 'APIError' },
    detail: { tags: ['admin'], summary: 'List all emails', operationId: 'adminGetAllEmails' },
  })
  .get('/admin/emails/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminSearchEmailsQuery,
    response: { 200: AdminModel.adminSearchEmailsResponse200, default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Search all emails', operationId: 'adminSearchEmails' },
  })
  .get('/admin/hooks', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminListHooksQuery,
    response: { 200: AdminModel.adminListHooksResponse200 },
    detail: { tags: ['admin'], summary: "List system's webhooks", operationId: 'adminListHooks' },
  })
  .post('/admin/hooks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateHookOption',
    response: { 201: 'Hook' },
    detail: { tags: ['admin'], summary: 'Create a hook', operationId: 'adminCreateHook' },
  })
  .get('/admin/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminGetHookParams,
    response: { 200: 'Hook' },
    detail: { tags: ['admin'], summary: 'Get a hook', operationId: 'adminGetHook' },
  })
  .delete('/admin/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminDeleteHookParams,
    response: { 204: t.Void() },
    detail: { tags: ['admin'], summary: 'Delete a hook', operationId: 'adminDeleteHook' },
  })
  .patch('/admin/hooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminEditHookParams,
    body: 'EditHookOption',
    response: { 200: 'Hook' },
    detail: { tags: ['admin'], summary: 'Update a hook', operationId: 'adminEditHook' },
  })
  .get('/admin/orgs', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminGetAllOrgsQuery,
    response: { 200: AdminModel.adminGetAllOrgsResponse200, default: 'APIError' },
    detail: { tags: ['admin'], summary: 'List all organizations', operationId: 'adminGetAllOrgs' },
  })
  .get('/admin/packages', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminListPackagesQuery,
    response: { 200: AdminModel.adminListPackagesResponse200, default: 'APIError' },
    detail: { tags: ['admin'], summary: 'List all packages', operationId: 'adminListPackages' },
  })
  .get('/admin/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.adminSearchUsersQuery,
    response: { 200: AdminModel.adminSearchUsersResponse200, default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Search users according filter conditions',
      operationId: 'adminSearchUsers',
    },
  })
  .post('/admin/users', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUserOption',
    response: { 201: 'User', default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Create a user', operationId: 'adminCreateUser' },
  })
  .delete('/admin/users/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminDeleteUserParams,
    query: AdminModel.adminDeleteUserQuery,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Delete a user', operationId: 'adminDeleteUser' },
  })
  .patch('/admin/users/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminEditUserParams,
    body: 'EditUserOption',
    response: { 200: 'User', default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Edit an existing user', operationId: 'adminEditUser' },
  })
  .get('/admin/users/:username/badges', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminListUserBadgesParams,
    response: { 200: AdminModel.adminListUserBadgesResponse200, default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: "List a user's badges",
      operationId: 'adminListUserBadges',
    },
  })
  .post('/admin/users/:username/badges', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminAddUserBadgesParams,
    body: 'UserBadgeOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Add a badge to a user',
      operationId: 'adminAddUserBadges',
    },
  })
  .delete('/admin/users/:username/badges', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminDeleteUserBadgesParams,
    body: 'UserBadgeOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Remove a badge from a user',
      operationId: 'adminDeleteUserBadges',
    },
  })
  .post('/admin/users/:username/keys', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCreatePublicKeyParams,
    body: 'CreateKeyOption',
    response: { 201: 'PublicKey', default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Add a public key on behalf of a user',
      operationId: 'adminCreatePublicKey',
    },
  })
  .delete('/admin/users/:username/keys/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminDeleteUserPublicKeyParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: "Delete a user's public key",
      operationId: 'adminDeleteUserPublicKey',
    },
  })
  .post('/admin/users/:username/orgs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCreateOrgParams,
    body: 'CreateOrgOption',
    response: { 201: 'Organization', default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Create an organization', operationId: 'adminCreateOrg' },
  })
  .post('/admin/users/:username/rename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminRenameUserParams,
    body: 'RenameUserOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['admin'], summary: 'Rename a user', operationId: 'adminRenameUser' },
  })
  .post('/admin/users/:username/repos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AdminModel.adminCreateRepoParams,
    body: 'CreateRepoOption',
    response: { 201: 'Repository', default: 'APIError' },
    detail: {
      tags: ['admin'],
      summary: 'Create a repository on behalf of a user',
      operationId: 'adminCreateRepo',
    },
  })
