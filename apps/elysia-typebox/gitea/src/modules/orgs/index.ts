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
  ActivitySchema,
  AttachmentSchema,
  CommentSchema,
  CreateHookOptionSchema,
  CreateHookOptionConfigSchema,
  CreateLabelOptionSchema,
  CreateOrUpdateSecretOptionSchema,
  CreateOrgOptionSchema,
  CreateProjectColumnOptionSchema,
  CreateProjectOptionSchema,
  CreateProjectWorkflowOptionSchema,
  CreateRepoOptionSchema,
  CreateTeamOptionSchema,
  CreateVariableOptionSchema,
  EditActionRunnerOptionSchema,
  EditHookOptionSchema,
  EditLabelOptionSchema,
  EditOrgOptionSchema,
  EditProjectColumnOptionSchema,
  EditProjectOptionSchema,
  EditProjectWorkflowOptionSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  HookSchema,
  InternalTrackerSchema,
  IssueSchema,
  LabelSchema,
  MilestoneSchema,
  MoveProjectColumnsOptionSchema,
  MoveProjectIssueOptionSchema,
  ObjectFormatNameSchema,
  OrganizationSchema,
  PermissionSchema,
  ProjectSchema,
  ProjectColumnSchema,
  ProjectWorkflowSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  PullRequestMetaSchema,
  PullRequestMinimalSchema,
  PullRequestMinimalHeadSchema,
  PullRequestMinimalHeadRepoSchema,
  RenameOrgOptionSchema,
  RepoTransferSchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  RepositoryMetaSchema,
  SecretSchema,
  StateTypeSchema,
  TeamSchema,
  TeamVisibilitySchema,
  UpdateUserAvatarOptionSchema,
  UpdateVariableOptionSchema,
  UserSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
} from '../../components/schemas'
import { OrgsModel } from './model'

export const orgs = new Elysia()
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
    Activity: ActivitySchema,
    Attachment: AttachmentSchema,
    Comment: CommentSchema,
    CreateHookOption: CreateHookOptionSchema,
    CreateHookOptionConfig: CreateHookOptionConfigSchema,
    CreateLabelOption: CreateLabelOptionSchema,
    CreateOrUpdateSecretOption: CreateOrUpdateSecretOptionSchema,
    CreateOrgOption: CreateOrgOptionSchema,
    CreateProjectColumnOption: CreateProjectColumnOptionSchema,
    CreateProjectOption: CreateProjectOptionSchema,
    CreateProjectWorkflowOption: CreateProjectWorkflowOptionSchema,
    CreateRepoOption: CreateRepoOptionSchema,
    CreateTeamOption: CreateTeamOptionSchema,
    CreateVariableOption: CreateVariableOptionSchema,
    EditActionRunnerOption: EditActionRunnerOptionSchema,
    EditHookOption: EditHookOptionSchema,
    EditLabelOption: EditLabelOptionSchema,
    EditOrgOption: EditOrgOptionSchema,
    EditProjectColumnOption: EditProjectColumnOptionSchema,
    EditProjectOption: EditProjectOptionSchema,
    EditProjectWorkflowOption: EditProjectWorkflowOptionSchema,
    ExternalTracker: ExternalTrackerSchema,
    ExternalWiki: ExternalWikiSchema,
    Hook: HookSchema,
    InternalTracker: InternalTrackerSchema,
    Issue: IssueSchema,
    Label: LabelSchema,
    Milestone: MilestoneSchema,
    MoveProjectColumnsOption: MoveProjectColumnsOptionSchema,
    MoveProjectIssueOption: MoveProjectIssueOptionSchema,
    ObjectFormatName: ObjectFormatNameSchema,
    Organization: OrganizationSchema,
    Permission: PermissionSchema,
    Project: ProjectSchema,
    ProjectColumn: ProjectColumnSchema,
    ProjectWorkflow: ProjectWorkflowSchema,
    ProjectWorkflowActions: ProjectWorkflowActionsSchema,
    ProjectWorkflowFilters: ProjectWorkflowFiltersSchema,
    PullRequestMeta: PullRequestMetaSchema,
    PullRequestMinimal: PullRequestMinimalSchema,
    PullRequestMinimalHead: PullRequestMinimalHeadSchema,
    PullRequestMinimalHeadRepo: PullRequestMinimalHeadRepoSchema,
    RenameOrgOption: RenameOrgOptionSchema,
    RepoTransfer: RepoTransferSchema,
    RepoWritePermission: RepoWritePermissionSchema,
    Repository: RepositorySchema,
    RepositoryMeta: RepositoryMetaSchema,
    Secret: SecretSchema,
    StateType: StateTypeSchema,
    Team: TeamSchema,
    TeamVisibility: TeamVisibilitySchema,
    UpdateUserAvatarOption: UpdateUserAvatarOptionSchema,
    UpdateVariableOption: UpdateVariableOptionSchema,
    User: UserSchema,
    UserTypeString: UserTypeStringSchema,
    VisibilityString: VisibilityStringSchema,
  })
  .get('/orgs', ({ query }) => { throw new Error('Not implemented') }, {
    query: OrgsModel.orgGetAllQuery,
    response: { 200: OrgsModel.orgGetAllResponse200 },
    detail: {
      tags: ['organization'],
      summary: 'Get list of organizations',
      operationId: 'orgGetAll',
    },
  })
  .post('/orgs', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOrgOption',
    response: { 201: 'Organization', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Create an organization', operationId: 'orgCreate' },
  })
  .get('/orgs/:org', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgGetParams,
    response: { 200: 'Organization', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Get an organization', operationId: 'orgGet' },
  })
  .delete('/orgs/:org', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Delete an organization', operationId: 'orgDelete' },
  })
  .patch('/orgs/:org', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgEditParams,
    body: 'EditOrgOption',
    response: { 200: 'Organization', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Edit an organization', operationId: 'orgEdit' },
  })
  .get('/orgs/:org/actions/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgWorkflowJobsParams,
    query: OrgsModel.getOrgWorkflowJobsQuery,
    response: { 200: 'ActionWorkflowJobsResponse', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get org-level workflow jobs',
      operationId: 'getOrgWorkflowJobs',
    },
  })
  .get('/orgs/:org/actions/runners', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgRunnersParams,
    query: OrgsModel.getOrgRunnersQuery,
    response: { 200: 'ActionRunnersResponse', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get org-level runners',
      operationId: 'getOrgRunners',
    },
  })
  .post('/orgs/:org/actions/runners/registration-token', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgCreateRunnerRegistrationTokenParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['organization'],
      summary: "Get an organization's actions runner registration token",
      operationId: 'orgCreateRunnerRegistrationToken',
    },
  })
  .get('/orgs/:org/actions/runners/:runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgRunnerParams,
    response: { 200: 'ActionRunner', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get an org-level runner',
      operationId: 'getOrgRunner',
    },
  })
  .delete('/orgs/:org/actions/runners/:runner_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.deleteOrgRunnerParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Delete an org-level runner',
      operationId: 'deleteOrgRunner',
    },
  })
  .patch('/orgs/:org/actions/runners/:runner_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.updateOrgRunnerParams,
    body: 'EditActionRunnerOption',
    response: { 200: 'ActionRunner', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Update an org-level runner',
      operationId: 'updateOrgRunner',
    },
  })
  .get('/orgs/:org/actions/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgWorkflowRunsParams,
    query: OrgsModel.getOrgWorkflowRunsQuery,
    response: { 200: 'ActionWorkflowRunsResponse', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get org-level workflow runs',
      operationId: 'getOrgWorkflowRuns',
    },
  })
  .get('/orgs/:org/actions/secrets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListActionsSecretsParams,
    query: OrgsModel.orgListActionsSecretsQuery,
    response: { 200: OrgsModel.orgListActionsSecretsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's actions secrets",
      operationId: 'orgListActionsSecrets',
    },
  })
  .put('/orgs/:org/actions/secrets/:secretname', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.updateOrgSecretParams,
    body: 'CreateOrUpdateSecretOption',
    response: { 201: t.Void(), 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Create or Update a secret value in an organization',
      operationId: 'updateOrgSecret',
    },
  })
  .delete('/orgs/:org/actions/secrets/:secretname', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.deleteOrgSecretParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Delete a secret in an organization',
      operationId: 'deleteOrgSecret',
    },
  })
  .get('/orgs/:org/actions/variables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgVariablesListParams,
    query: OrgsModel.getOrgVariablesListQuery,
    response: { 200: OrgsModel.getOrgVariablesListResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get an org-level variables list',
      operationId: 'getOrgVariablesList',
    },
  })
  .get('/orgs/:org/actions/variables/:variablename', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.getOrgVariableParams,
    response: { 200: 'ActionVariable', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get an org-level variable',
      operationId: 'getOrgVariable',
    },
  })
  .put('/orgs/:org/actions/variables/:variablename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.updateOrgVariableParams,
    body: 'UpdateVariableOption',
    response: { 201: t.Void(), 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Update an org-level variable',
      operationId: 'updateOrgVariable',
    },
  })
  .post('/orgs/:org/actions/variables/:variablename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.createOrgVariableParams,
    body: 'CreateVariableOption',
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Create an org-level variable',
      operationId: 'createOrgVariable',
    },
  })
  .delete('/orgs/:org/actions/variables/:variablename', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.deleteOrgVariableParams,
    response: { 200: 'ActionVariable', 201: t.Void(), 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Delete an org-level variable',
      operationId: 'deleteOrgVariable',
    },
  })
  .get('/orgs/:org/activities/feeds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListActivityFeedsParams,
    query: OrgsModel.orgListActivityFeedsQuery,
    response: { 200: OrgsModel.orgListActivityFeedsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's activity feeds",
      operationId: 'orgListActivityFeeds',
    },
  })
  .post('/orgs/:org/avatar', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgUpdateAvatarParams,
    body: 'UpdateUserAvatarOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Update Avatar', operationId: 'orgUpdateAvatar' },
  })
  .delete('/orgs/:org/avatar', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteAvatarParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Delete Avatar', operationId: 'orgDeleteAvatar' },
  })
  .get('/orgs/:org/blocks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.organizationListBlocksParams,
    query: OrgsModel.organizationListBlocksQuery,
    response: { 200: OrgsModel.organizationListBlocksResponse200 },
    detail: {
      tags: ['organization'],
      summary: 'List users blocked by the organization',
      operationId: 'organizationListBlocks',
    },
  })
  .get('/orgs/:org/blocks/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.organizationCheckUserBlockParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Check if a user is blocked by the organization',
      operationId: 'organizationCheckUserBlock',
    },
  })
  .put('/orgs/:org/blocks/:username', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.organizationBlockUserParams,
    query: OrgsModel.organizationBlockUserQuery,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Block a user',
      operationId: 'organizationBlockUser',
    },
  })
  .delete('/orgs/:org/blocks/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.organizationUnblockUserParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Unblock a user',
      operationId: 'organizationUnblockUser',
    },
  })
  .get('/orgs/:org/hooks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListHooksParams,
    query: OrgsModel.orgListHooksQuery,
    response: { 200: OrgsModel.orgListHooksResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's webhooks",
      operationId: 'orgListHooks',
    },
  })
  .post('/orgs/:org/hooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgCreateHookParams,
    body: 'CreateHookOption',
    response: { 201: 'Hook', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Create a hook', operationId: 'orgCreateHook' },
  })
  .get('/orgs/:org/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgGetHookParams,
    response: { 200: 'Hook', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Get a hook', operationId: 'orgGetHook' },
  })
  .delete('/orgs/:org/hooks/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteHookParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Delete a hook', operationId: 'orgDeleteHook' },
  })
  .patch('/orgs/:org/hooks/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgEditHookParams,
    body: 'EditHookOption',
    response: { 200: 'Hook', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Update a hook', operationId: 'orgEditHook' },
  })
  .get('/orgs/:org/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListLabelsParams,
    query: OrgsModel.orgListLabelsQuery,
    response: { 200: OrgsModel.orgListLabelsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's labels",
      operationId: 'orgListLabels',
    },
  })
  .post('/orgs/:org/labels', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgCreateLabelParams,
    body: 'CreateLabelOption',
    response: { 201: 'Label', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Create a label for an organization',
      operationId: 'orgCreateLabel',
    },
  })
  .get('/orgs/:org/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgGetLabelParams,
    response: { 200: 'Label', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Get a single label', operationId: 'orgGetLabel' },
  })
  .delete('/orgs/:org/labels/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteLabelParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Delete a label', operationId: 'orgDeleteLabel' },
  })
  .patch('/orgs/:org/labels/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgEditLabelParams,
    body: 'EditLabelOption',
    response: { 200: 'Label', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Update a label', operationId: 'orgEditLabel' },
  })
  .get('/orgs/:org/members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListMembersParams,
    query: OrgsModel.orgListMembersQuery,
    response: { 200: OrgsModel.orgListMembersResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's members",
      operationId: 'orgListMembers',
    },
  })
  .get('/orgs/:org/members/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgIsMemberParams,
    response: { 204: t.Void(), 303: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Check if a user is a member of an organization',
      operationId: 'orgIsMember',
    },
  })
  .delete('/orgs/:org/members/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteMemberParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Remove a member from an organization',
      operationId: 'orgDeleteMember',
    },
  })
  .get('/orgs/:org/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListProjectsParams,
    query: OrgsModel.orgListProjectsQuery,
    response: { 200: OrgsModel.orgListProjectsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's projects",
      operationId: 'orgListProjects',
    },
  })
  .post('/orgs/:org/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgCreateProjectParams,
    body: 'CreateProjectOption',
    response: { 201: 'Project', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Create a project owned by an organization',
      operationId: 'orgCreateProject',
    },
  })
  .get('/orgs/:org/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgGetProjectParams,
    response: { 200: 'Project', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Get a project', operationId: 'orgGetProject' },
  })
  .delete('/orgs/:org/projects/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteProjectParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Delete a project',
      operationId: 'orgDeleteProject',
    },
  })
  .patch('/orgs/:org/projects/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgEditProjectParams,
    body: 'EditProjectOption',
    response: { 200: 'Project', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Edit a project', operationId: 'orgEditProject' },
  })
  .get('/orgs/:org/projects/:id/columns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListProjectColumnsParams,
    query: OrgsModel.orgListProjectColumnsQuery,
    response: { 200: OrgsModel.orgListProjectColumnsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List a project's columns",
      operationId: 'orgListProjectColumns',
    },
  })
  .post('/orgs/:org/projects/:id/columns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgCreateProjectColumnParams,
    body: 'CreateProjectColumnOption',
    response: { 201: 'ProjectColumn', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Create a column in a project',
      operationId: 'orgCreateProjectColumn',
    },
  })
  .post('/orgs/:org/projects/:id/columns/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgMoveProjectColumnsParams,
    body: 'MoveProjectColumnsOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "Reorder a project's columns",
      description:
        'Reorders every column of the project at once. The body lists all column IDs in their new order.',
      operationId: 'orgMoveProjectColumns',
    },
  })
  .get('/orgs/:org/projects/:id/columns/:column_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgGetProjectColumnParams,
    response: { 200: 'ProjectColumn', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get a project column',
      operationId: 'orgGetProjectColumn',
    },
  })
  .delete('/orgs/:org/projects/:id/columns/:column_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteProjectColumnParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Delete a project column',
      description:
        'The default column cannot be deleted while it is still the column new issues land in.',
      operationId: 'orgDeleteProjectColumn',
    },
  })
  .patch('/orgs/:org/projects/:id/columns/:column_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgEditProjectColumnParams,
    body: 'EditProjectColumnOption',
    response: { 200: 'ProjectColumn', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Edit a project column',
      operationId: 'orgEditProjectColumn',
    },
  })
  .post('/orgs/:org/projects/:id/columns/:column_id/default', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgSetDefaultProjectColumnParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "Set a project's default column",
      description: 'The default column is where newly assigned issues land.',
      operationId: 'orgSetDefaultProjectColumn',
    },
  })
  .get('/orgs/:org/projects/:id/columns/:column_id/issues', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListProjectColumnIssuesParams,
    query: OrgsModel.orgListProjectColumnIssuesQuery,
    response: { 200: OrgsModel.orgListProjectColumnIssuesResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'List the issues in a project column',
      operationId: 'orgListProjectColumnIssues',
    },
  })
  .post('/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgAddIssueToProjectColumnParams,
    response: { 201: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Add an issue to a project column',
      description:
        'Assigns the issue to the project if it is not a member yet, then places it in the column.',
      operationId: 'orgAddIssueToProjectColumn',
    },
  })
  .delete('/orgs/:org/projects/:id/columns/:column_id/issues/:issue_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgRemoveIssueFromProjectColumnParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Remove an issue from a project column',
      operationId: 'orgRemoveIssueFromProjectColumn',
    },
  })
  .post('/orgs/:org/projects/:id/issues/:issue_id/move', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgMoveProjectIssueParams,
    body: 'MoveProjectIssueOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "Move an issue between a project's columns",
      operationId: 'orgMoveProjectIssue',
    },
  })
  .get('/orgs/:org/projects/:id/workflows', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListProjectWorkflowsParams,
    query: OrgsModel.orgListProjectWorkflowsQuery,
    response: { 200: OrgsModel.orgListProjectWorkflowsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List a project's workflows",
      operationId: 'orgListProjectWorkflows',
    },
  })
  .post('/orgs/:org/projects/:id/workflows', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgCreateProjectWorkflowParams,
    body: 'CreateProjectWorkflowOption',
    response: { 201: 'ProjectWorkflow', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Create a project workflow',
      operationId: 'orgCreateProjectWorkflow',
    },
  })
  .get('/orgs/:org/projects/:id/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgGetProjectWorkflowParams,
    response: { 200: 'ProjectWorkflow', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Get a project workflow',
      operationId: 'orgGetProjectWorkflow',
    },
  })
  .delete('/orgs/:org/projects/:id/workflows/:workflow_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteProjectWorkflowParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Delete a project workflow',
      operationId: 'orgDeleteProjectWorkflow',
    },
  })
  .patch('/orgs/:org/projects/:id/workflows/:workflow_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgEditProjectWorkflowParams,
    body: 'EditProjectWorkflowOption',
    response: { 200: 'ProjectWorkflow', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Edit a project workflow',
      operationId: 'orgEditProjectWorkflow',
    },
  })
  .get('/orgs/:org/public_members', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListPublicMembersParams,
    query: OrgsModel.orgListPublicMembersQuery,
    response: { 200: OrgsModel.orgListPublicMembersResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's public members",
      operationId: 'orgListPublicMembers',
    },
  })
  .get('/orgs/:org/public_members/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgIsPublicMemberParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Check if a user is a public member of an organization',
      operationId: 'orgIsPublicMember',
    },
  })
  .put('/orgs/:org/public_members/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgPublicizeMemberParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "Publicize a user's membership",
      operationId: 'orgPublicizeMember',
    },
  })
  .delete('/orgs/:org/public_members/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgConcealMemberParams,
    response: { 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "Conceal a user's membership",
      operationId: 'orgConcealMember',
    },
  })
  .post('/orgs/:org/rename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.renameOrgParams,
    body: 'RenameOrgOption',
    response: { 204: t.Void(), default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Rename an organization', operationId: 'renameOrg' },
  })
  .get('/orgs/:org/repos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListReposParams,
    query: OrgsModel.orgListReposQuery,
    response: { 200: OrgsModel.orgListReposResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's repos",
      operationId: 'orgListRepos',
    },
  })
  .post('/orgs/:org/repos', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.createOrgRepoParams,
    body: 'CreateRepoOption',
    response: { 201: 'Repository', default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Create a repository in an organization',
      operationId: 'createOrgRepo',
    },
  })
  .delete('/orgs/:org/repos', ({ params }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgDeleteReposParams,
    response: { 202: t.Void(), 204: t.Void(), default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Delete all repositories in an organization',
      operationId: 'orgDeleteRepos',
    },
  })
  .get('/orgs/:org/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgListTeamsParams,
    query: OrgsModel.orgListTeamsQuery,
    response: { 200: OrgsModel.orgListTeamsResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: "List an organization's teams",
      operationId: 'orgListTeams',
    },
  })
  .post('/orgs/:org/teams', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.orgCreateTeamParams,
    body: 'CreateTeamOption',
    response: { 201: 'Team', default: 'APIError' },
    detail: { tags: ['organization'], summary: 'Create a team', operationId: 'orgCreateTeam' },
  })
  .get('/orgs/:org/teams/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OrgsModel.teamSearchParams,
    query: OrgsModel.teamSearchQuery,
    response: { 200: OrgsModel.teamSearchResponse200, default: 'APIError' },
    detail: {
      tags: ['organization'],
      summary: 'Search for teams within an organization',
      operationId: 'teamSearch',
    },
  })
