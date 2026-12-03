import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountLinksSchema,
  AuthorSchema,
  BaseCommitSchema,
  BranchSchema,
  CommitSchema,
  CommitterSchema,
  ErrorSchema,
  LinkSchema,
  ObjectSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceAccessSchema,
  ParticipantSchema,
  ProjectSchema,
  RefSchema,
  RepositorySchema,
  RepositoryPermissionSchema,
  TeamSchema,
  TeamLinksSchema,
  UserSchema,
  UserLinksSchema,
  WorkspaceSchema,
  WorkspaceAccessSchema,
  WorkspaceBaseSchema,
  WorkspaceMembershipSchema,
} from '../../components/schemas'
import { UserModel } from './model'

export const user = new Elysia()
  .model({
    Account: AccountSchema,
    AccountLinks: AccountLinksSchema,
    Author: AuthorSchema,
    BaseCommit: BaseCommitSchema,
    Branch: BranchSchema,
    Commit: CommitSchema,
    Committer: CommitterSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Object: ObjectSchema,
    PaginatedRepositoryPermissions: PaginatedRepositoryPermissionsSchema,
    PaginatedWorkspaceAccess: PaginatedWorkspaceAccessSchema,
    Participant: ParticipantSchema,
    Project: ProjectSchema,
    Ref: RefSchema,
    Repository: RepositorySchema,
    RepositoryPermission: RepositoryPermissionSchema,
    Team: TeamSchema,
    TeamLinks: TeamLinksSchema,
    User: UserSchema,
    UserLinks: UserLinksSchema,
    Workspace: WorkspaceSchema,
    WorkspaceAccess: WorkspaceAccessSchema,
    WorkspaceBase: WorkspaceBaseSchema,
    WorkspaceMembership: WorkspaceMembershipSchema,
  })
  .get('/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 401: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get current user',
      description: 'Returns the currently logged in user.',
      operationId: 'getUser',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/user/emails', () => { throw new Error('Not implemented') }, {
    response: { default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'List email addresses for current user',
      description:
        "Returns all the authenticated user's email addresses. Both\nconfirmed and unconfirmed.",
      operationId: 'getUserEmails',
      security: [{ oauth2: ['email'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/user/emails/:email', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserEmailsByEmailParams,
    response: { default: 'Error' },
    detail: {
      tags: ['Users'],
      summary: 'Get an email address for current user',
      description:
        "Returns details about a specific one of the authenticated user's\nemail addresses.\n\nDetails describe whether the address has been confirmed by the user and\nwhether it is the user's primary address or not.",
      operationId: 'getUserEmailsByEmail',
      security: [{ oauth2: ['email'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/user/workspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserWorkspacesQuery,
    response: { 200: 'PaginatedWorkspaceAccess', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List workspaces for the current user',
      description:
        'Returns an object for each workspace accessible to the caller. This object\nalso contains details on whether the caller has admin permissions on the workspace\n(`"administrator" = true`) or not (`"administrator" = false`).\n\nQueries support filtering based on administrator permissions,\n[sorting](/cloud/bitbucket/rest/intro/#sorting-query-results) or\n[filtering](/cloud/bitbucket/rest/intro/#filtering) by `slug`. Results can\nbe [paginated](/cloud/bitbucket/rest/intro/#pagination).',
      operationId: 'getUserWorkspaces',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/user/workspaces/:workspace/permission', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserWorkspacesByWorkspacePermissionParams,
    response: { 200: 'WorkspaceMembership', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get user permission on a workspace',
      description:
        "Returns the caller's effective role; as in, the highest level of privilege\nthe caller has for the workspace.\nIf the calling user is a member of multiple groups with distinct roles, only the\nhighest level is returned.\n\nPermissions can be:\n\n* `owner`\n* `create-project`\n* `collaborator` (deprecated; see this\n[deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/) for more details)\n* `member`",
      operationId: 'getUserWorkspacesByWorkspacePermission',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/user/workspaces/:workspace/permissions/repositories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UserModel.getUserWorkspacesByWorkspacePermissionsRepositoriesParams,
    query: UserModel.getUserWorkspacesByWorkspacePermissionsRepositoriesQuery,
    response: { 200: 'PaginatedRepositoryPermissions', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Repositories'],
      summary: 'List repository permissions in a workspace for a user',
      description:
        'Returns an object for each repository the caller has explicit access to in the\nspecified workspace and their effective permission — the highest level of\npermission the caller has. This does not return public repositories that the\nuser was not granted any specific permission in, and does not distinguish between\nexplicit and implicit privileges.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nrepository or permission by adding the following query string\nparameters:\n\n* `q=repository.name="bits"` or `q=permission>"read"`\n* `sort=repository.name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      operationId: 'getUserWorkspacesByWorkspacePermissionsRepositories',
      security: [{ oauth2: ['account', 'repository'] }, { basic: [] }, { api_key: [] }],
    },
  })
