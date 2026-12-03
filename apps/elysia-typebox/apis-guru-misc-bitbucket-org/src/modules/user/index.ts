import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountLinksSchema,
  AuthorSchema,
  BaseCommitSchema,
  BranchSchema,
  CommitSchema,
  ErrorSchema,
  LinkSchema,
  ObjectSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceMembershipsSchema,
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
    Error: ErrorSchema,
    Link: LinkSchema,
    Object: ObjectSchema,
    PaginatedRepositoryPermissions: PaginatedRepositoryPermissionsSchema,
    PaginatedWorkspaceMemberships: PaginatedWorkspaceMembershipsSchema,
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
  .get('/user/permissions/repositories', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserPermissionsRepositoriesQuery,
    response: { 200: 'PaginatedRepositoryPermissions' },
    detail: {
      tags: ['Repositories'],
      summary: 'List repository permissions for a user',
      description:
        'Returns an object for each repository the caller has explicit access\nto and their effective permission — the highest level of permission the\ncaller has. This does not return public repositories that the user was\nnot granted any specific permission in, and does not distinguish between\nexplicit and implicit privileges.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/user/permissions/repositories\n\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "nickname": "evzijst",\n        "display_name": "Erik van Zijst",\n        "uuid": "{d301aafa-d676-4ee0-88be-962be7417567}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "bitbucket/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "admin"\n    }\n  ],\n  "page": 1,\n  "size": 1\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nrepository or permission by adding the following query string\nparameters:\n\n* `q=repository.name="geordi"` or `q=permission>"read"`\n* `sort=repository.name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      operationId: 'getUserPermissionsRepositories',
      security: [{ oauth2: ['account', 'repository'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/user/permissions/workspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: UserModel.getUserPermissionsWorkspacesQuery,
    response: { 200: 'PaginatedWorkspaceMemberships', 401: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List workspaces for the current user',
      description:
        'Returns an object for each workspace the caller is a member of, and\ntheir effective role - the highest level of privilege the caller has.\nIf a user is a member of multiple groups with distinct roles, only the\nhighest level is returned.\n\nPermissions can be:\n\n* `owner`\n* `collaborator`\n* `member`\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/user/permissions/workspaces\n\n{\n  "pagelen": 10,\n  "page": 1,\n  "size": 1,\n  "values": [\n    {\n      "type": "workspace_membership",\n      "permission": "owner",\n      "last_accessed": "2019-03-07T12:35:02.900024+00:00",\n      "added_on": "2018-10-11T17:42:02.961424+00:00",\n      "user": {\n        "type": "user",\n        "uuid": "{470c176d-3574-44ea-bb41-89e8638bcca4}",\n        "nickname": "evzijst",\n        "display_name": "Erik van Zijst",\n      },\n      "workspace": {\n        "type": "workspace",\n        "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n        "slug": "bbworkspace1",\n        "name": "Atlassian Bitbucket",\n      }\n    }\n  ]\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nworkspace or permission by adding the following query string parameters:\n\n* `q=workspace.slug="bbworkspace1"` or `q=permission="owner"`\n* `sort=workspace.slug`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      operationId: 'getUserPermissionsWorkspaces',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
