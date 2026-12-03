import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountLinksSchema,
  AuthorSchema,
  BaseCommitSchema,
  BranchSchema,
  BranchingModelSettingsSchema,
  CommitSchema,
  CommitFileSchema,
  DefaultReviewerAndTypeSchema,
  ErrorSchema,
  LinkSchema,
  ObjectSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedProjectDeployKeysSchema,
  PaginatedProjectsSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  PaginatedWorkspaceMembershipsSchema,
  PaginatedWorkspacesSchema,
  ParticipantSchema,
  PipelineVariableSchema,
  ProjectSchema,
  ProjectBranchingModelSchema,
  ProjectDeployKeySchema,
  RefSchema,
  RepositorySchema,
  RepositoryPermissionSchema,
  SearchCodeSearchResultSchema,
  SearchContentMatchSchema,
  SearchLineSchema,
  SearchResultPageSchema,
  SearchSegmentSchema,
  TeamSchema,
  TeamLinksSchema,
  UserSchema,
  UserLinksSchema,
  WebhookSubscriptionSchema,
  WorkspaceSchema,
  WorkspaceMembershipSchema,
} from '../../components/schemas'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .model({
    Account: AccountSchema,
    AccountLinks: AccountLinksSchema,
    Author: AuthorSchema,
    BaseCommit: BaseCommitSchema,
    Branch: BranchSchema,
    BranchingModelSettings: BranchingModelSettingsSchema,
    Commit: CommitSchema,
    CommitFile: CommitFileSchema,
    DefaultReviewerAndType: DefaultReviewerAndTypeSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Object: ObjectSchema,
    PaginatedDefaultReviewerAndType: PaginatedDefaultReviewerAndTypeSchema,
    PaginatedPipelineVariables: PaginatedPipelineVariablesSchema,
    PaginatedProjectDeployKeys: PaginatedProjectDeployKeysSchema,
    PaginatedProjects: PaginatedProjectsSchema,
    PaginatedRepositoryPermissions: PaginatedRepositoryPermissionsSchema,
    PaginatedWebhookSubscriptions: PaginatedWebhookSubscriptionsSchema,
    PaginatedWorkspaceMemberships: PaginatedWorkspaceMembershipsSchema,
    PaginatedWorkspaces: PaginatedWorkspacesSchema,
    Participant: ParticipantSchema,
    PipelineVariable: PipelineVariableSchema,
    Project: ProjectSchema,
    ProjectBranchingModel: ProjectBranchingModelSchema,
    ProjectDeployKey: ProjectDeployKeySchema,
    Ref: RefSchema,
    Repository: RepositorySchema,
    RepositoryPermission: RepositoryPermissionSchema,
    SearchCodeSearchResult: SearchCodeSearchResultSchema,
    SearchContentMatch: SearchContentMatchSchema,
    SearchLine: SearchLineSchema,
    SearchResultPage: SearchResultPageSchema,
    SearchSegment: SearchSegmentSchema,
    Team: TeamSchema,
    TeamLinks: TeamLinksSchema,
    User: UserSchema,
    UserLinks: UserLinksSchema,
    WebhookSubscription: WebhookSubscriptionSchema,
    Workspace: WorkspaceSchema,
    WorkspaceMembership: WorkspaceMembershipSchema,
  })
  .get('/workspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkspacesModel.getWorkspacesQuery,
    response: { 200: 'PaginatedWorkspaces', 401: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List workspaces for user',
      description:
        'Returns a list of workspaces accessible by the authenticated user.\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces\n\n{\n  "pagelen": 10,\n  "page": 1,\n  "size": 1,\n  "values": [\n    {\n        "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n        "links": {\n            "owners": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/members?q=permission%3D%22owner%22"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1"\n            },\n            "repositories": {\n                "href": "https://api.bitbucket.org/2.0/repositories/bbworkspace1"\n            },\n            "snippets": {\n                "href": "https://api.bitbucket.org/2.0/snippets/bbworkspace1"\n            },\n            "html": {\n                "href": "https://bitbucket.org/bbworkspace1/"\n            },\n            "avatar": {\n                "href": "https://bitbucket.org/workspaces/bbworkspace1/avatar/?ts=1543465801"\n            },\n            "members": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/members"\n            },\n            "projects": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/projects"\n            }\n        },\n        "created_on": "2018-11-14T19:15:05.058566+00:00",\n        "type": "workspace",\n        "slug": "bbworkspace1",\n        "is_private": true,\n        "name": "Atlassian Bitbucket"\n    }\n  ]\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nworkspace or permission by adding the following query string parameters:\n\n* `q=slug="bbworkspace1"` or `q=is_private=true`\n* `sort=created_on`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**',
      operationId: 'getWorkspaces',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceParams,
    response: { 200: 'Workspace', 404: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get a workspace',
      description: 'Returns the requested workspace.',
      operationId: 'getWorkspacesByWorkspace',
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/hooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceHooksParams,
    response: { 200: 'PaginatedWebhookSubscriptions', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'List webhooks for a workspace',
      description: 'Returns a paginated list of webhooks installed on this workspace.',
      operationId: 'getWorkspacesByWorkspaceHooks',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/workspaces/:workspace/hooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.postWorkspacesByWorkspaceHooksParams,
    response: { 201: 'WebhookSubscription', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'Create a webhook for a workspace',
      description:
        'Creates a new webhook on the specified workspace.\n\nWorkspace webhooks are fired for events from all repositories contained\nby that workspace.\n\nExample:\n\n```\n$ curl -X POST -u credentials -H \'Content-Type: application/json\'\n  https://api.bitbucket.org/2.0/workspaces/my-workspace/hooks\n  -d \'\n    {\n      "description": "Webhook Description",\n      "url": "https://example.com/",\n      "active": true,\n      "events": [\n        "repo:push",\n        "issue:created",\n        "issue:updated"\n      ]\n    }\'\n```\n\nThis call requires the webhook scope, as well as any scope\nthat applies to the events that the webhook subscribes to. In the\nexample above that means: `webhook`, `repository` and `issue`.\n\nThe `url` must properly resolve and cannot be an internal, non-routed address.\n\nOnly workspace owners can install webhooks on workspaces.',
      operationId: 'postWorkspacesByWorkspaceHooks',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/hooks/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceHooksByUidParams,
    response: { 200: 'WebhookSubscription', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'Get a webhook for a workspace',
      description: 'Returns the webhook with the specified id installed on the given\nworkspace.',
      operationId: 'getWorkspacesByWorkspaceHooksByUid',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put('/workspaces/:workspace/hooks/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.putWorkspacesByWorkspaceHooksByUidParams,
    response: { 200: 'WebhookSubscription', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'Update a webhook for a workspace',
      description:
        'Updates the specified webhook subscription.\n\nThe following properties can be mutated:\n\n* `description`\n* `url`\n* `active`\n* `events`',
      operationId: 'putWorkspacesByWorkspaceHooksByUid',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/workspaces/:workspace/hooks/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.deleteWorkspacesByWorkspaceHooksByUidParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'Delete a webhook for a workspace',
      description: 'Deletes the specified webhook subscription from the given workspace.',
      operationId: 'deleteWorkspacesByWorkspaceHooksByUid',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceMembersParams,
    response: { 200: 'PaginatedWorkspaceMemberships', 401: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List users in a workspace',
      description: 'Returns all members of the requested workspace.',
      operationId: 'getWorkspacesByWorkspaceMembers',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/members/:member', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceMembersByMemberParams,
    response: { 200: 'WorkspaceMembership', 401: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get user membership for a workspace',
      description:
        'Returns the workspace membership, which includes\na `User` object for the member and a `Workspace` object\nfor the requested workspace.',
      operationId: 'getWorkspacesByWorkspaceMembersByMember',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspacePermissionsParams,
    query: WorkspacesModel.getWorkspacesByWorkspacePermissionsQuery,
    response: { 200: 'PaginatedWorkspaceMemberships', 401: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List user permissions in a workspace',
      description:
        'Returns the list of members in a workspace\nand their permission levels.\nPermission can be:\n* `owner`\n* `collaborator`\n* `member`\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**\n\nExample:\n\n```\n$ curl -X https://api.bitbucket.org/2.0/workspaces/bbworkspace1/permissions\n\n{\n    "pagelen": 10,\n    "values": [\n        {\n            "permission": "owner",\n            "type": "workspace_membership",\n            "user": {\n                "type": "user",\n                "uuid": "{470c176d-3574-44ea-bb41-89e8638bcca4}",\n                "display_name": "Erik van Zijst",\n            },\n            "workspace": {\n                "type": "workspace",\n                "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n                "slug": "bbworkspace1",\n                "name": "Atlassian Bitbucket",\n            }\n        },\n        {\n            "permission": "member",\n            "type": "workspace_membership",\n            "user": {\n                "type": "user",\n                "nickname": "seanaty",\n                "display_name": "Sean Conaty",\n                "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n            },\n            "workspace": {\n                "type": "workspace",\n                "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n                "slug": "bbworkspace1",\n                "name": "Atlassian Bitbucket",\n            }\n        }\n    ],\n    "page": 1,\n    "size": 2\n}\n```\n\nResults may be further [filtered](/cloud/bitbucket/rest/intro/#filtering) by\npermission by adding the following query string parameters:\n\n* `q=permission="owner"`',
      operationId: 'getWorkspacesByWorkspacePermissions',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/permissions/repositories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspacePermissionsRepositoriesParams,
    query: WorkspacesModel.getWorkspacesByWorkspacePermissionsRepositoriesQuery,
    response: { 200: 'PaginatedRepositoryPermissions', 403: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List all repository permissions for a workspace',
      description:
        'Returns an object for each repository permission for all of a\nworkspace\'s repositories.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the team may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/permissions/repositories\n\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Erik van Zijst",\n        "uuid": "{d301aafa-d676-4ee0-88be-962be7417567}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "admin"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Sean Conaty",\n        "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "write"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Jeff Zeng",\n        "uuid": "{47f92a9a-c3a3-4d0b-bc4e-782a969c5c72}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "whee",\n        "full_name": "atlassian_tutorial/whee",\n        "uuid": "{30ba25e9-51ff-4555-8dd0-fc7ee2fa0895}"\n      },\n      "permission": "admin"\n    }\n  ],\n  "page": 1,\n  "size": 3\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby repository, user, or permission by adding the following query string\nparameters:\n\n* `q=repository.name="geordi"` or `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      operationId: 'getWorkspacesByWorkspacePermissionsRepositories',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/permissions/repositories/:repo_slug', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspacePermissionsRepositoriesByRepo_slugParams,
    query: WorkspacesModel.getWorkspacesByWorkspacePermissionsRepositoriesByRepo_slugQuery,
    response: { 200: 'PaginatedRepositoryPermissions', 403: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List a repository permissions for a workspace',
      description:
        'Returns an object for the repository permission of each user in the\nrequested repository.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the repository may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/permissions/repositories/geordi\n\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Erik van Zijst",\n        "uuid": "{d301aafa-d676-4ee0-88be-962be7417567}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "admin"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Sean Conaty",\n        "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "write"\n    }\n  ],\n  "page": 1,\n  "size": 2\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby user, or permission by adding the following query string parameters:\n\n* `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      operationId: 'getWorkspacesByWorkspacePermissionsRepositoriesByRepo_slug',
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/.well-known/openid-configuration',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WorkspacesModel.getOIDCConfigurationParams,
      response: { 200: t.Void(), 404: 'Error' },
      detail: {
        tags: ['Pipelines'],
        summary: 'Get OpenID configuration for OIDC in Pipelines',
        description:
          'This is part of OpenID Connect for Pipelines, see https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/',
        operationId: 'getOIDCConfiguration',
      },
    },
  )
  .get('/workspaces/:workspace/pipelines-config/identity/oidc/keys.json', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getOIDCKeysParams,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Get keys for OIDC in Pipelines',
      description:
        'This is part of OpenID Connect for Pipelines, see https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/',
      operationId: 'getOIDCKeys',
    },
  })
  .get('/workspaces/:workspace/pipelines-config/variables', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getPipelineVariablesForWorkspaceParams,
    response: { 200: 'PaginatedPipelineVariables' },
    detail: {
      tags: ['Pipelines'],
      summary: 'List variables for a workspace',
      description: 'Find workspace level variables.',
      operationId: 'getPipelineVariablesForWorkspace',
    },
  })
  .post('/workspaces/:workspace/pipelines-config/variables', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.createPipelineVariableForWorkspaceParams,
    body: 'PipelineVariable',
    response: { 201: 'PipelineVariable', 404: 'Error', 409: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Create a variable for a workspace',
      description: 'Create a workspace level variable.',
      operationId: 'createPipelineVariableForWorkspace',
    },
  })
  .get('/workspaces/:workspace/pipelines-config/variables/:variable_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getPipelineVariableForWorkspaceParams,
    response: { 200: 'PipelineVariable', 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Get variable for a workspace',
      description: 'Retrieve a workspace level variable.',
      operationId: 'getPipelineVariableForWorkspace',
    },
  })
  .put(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WorkspacesModel.updatePipelineVariableForWorkspaceParams,
      body: 'PipelineVariable',
      response: { 200: 'PipelineVariable', 404: 'Error' },
      detail: {
        tags: ['Pipelines'],
        summary: 'Update variable for a workspace',
        description: 'Update a workspace level variable.',
        operationId: 'updatePipelineVariableForWorkspace',
      },
    },
  )
  .delete('/workspaces/:workspace/pipelines-config/variables/:variable_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.deletePipelineVariableForWorkspaceParams,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Delete a variable for a workspace',
      description: 'Delete a workspace level variable.',
      operationId: 'deletePipelineVariableForWorkspace',
    },
  })
  .get('/workspaces/:workspace/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceProjectsParams,
    response: { 200: 'PaginatedProjects', 404: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List projects in a workspace',
      description: 'Returns the list of projects in this workspace.',
      operationId: 'getWorkspacesByWorkspaceProjects',
      security: [{ oauth2: ['project'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/workspaces/:workspace/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.postWorkspacesByWorkspaceProjectsParams,
    body: 'Project',
    response: { 201: 'Project', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects'],
      summary: 'Create a project in a workspace',
      description:
        'Creates a new project.\n\nNote that the avatar has to be embedded as either a data-url\nor a URL to an external image as shown in the examples below:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "data:image/gif;base64,R0lGODlhEAAQAMQAAORHHOVSKudfOulrSOp3WOyDZu6QdvCchPGolfO0o/..."\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/teams/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```\n\nor even:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "http://i.imgur.com/72tRx4w.gif"\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/teams/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```',
      operationId: 'postWorkspacesByWorkspaceProjects',
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/projects/:project_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyParams,
    response: { 200: 'Project', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects', 'Workspaces'],
      summary: 'Get a project for a workspace',
      description: 'Returns the requested project.',
      operationId: 'getWorkspacesByWorkspaceProjectsByProject_key',
      security: [{ oauth2: ['project'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put('/workspaces/:workspace/projects/:project_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.putWorkspacesByWorkspaceProjectsByProject_keyParams,
    body: 'Project',
    response: { 200: 'Project', 201: 'Project', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects'],
      summary: 'Update a project for a workspace',
      description:
        'Since this endpoint can be used to both update and to create a\nproject, the request body depends on the intent.\n\n#### Creation\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The `key` should not be specified in the body of request\n(since it is already present in the URL). The `name` is required,\neverything else is optional.\n\n#### Update\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The key is not required in the body (since it is already in\nthe URL). The key may be specified in the body, if the intent is\nto change the key itself. In such a scenario, the location of the\nproject is changed and is returned in the `Location` header of the\nresponse.',
      operationId: 'putWorkspacesByWorkspaceProjectsByProject_key',
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/workspaces/:workspace/projects/:project_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.deleteWorkspacesByWorkspaceProjectsByProject_keyParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects'],
      summary: 'Delete a project for a workspace',
      description:
        'Deletes this project. This is an irreversible operation.\n\nYou cannot delete a project that still contains repositories.\nTo delete the project, [delete](/cloud/bitbucket/rest/api-group-repositories/#api-repositories-workspace-repo-slug-delete)\nor transfer the repositories first.\n\nExample:\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/bbworkspace1/PROJ\n```',
      operationId: 'deleteWorkspacesByWorkspaceProjectsByProject_key',
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/projects/:project_key/branching-model', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyBranchingModelParams,
    response: { 200: 'ProjectBranchingModel', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Branching model'],
      summary: 'Get the branching model for a project',
      description:
        'Return the branching model set at the project level. This view is\nread-only. The branching model settings can be changed using the\n[settings](#api-workspaces-workspace-projects-project-key-branching-model-settings-get)\nAPI.\n\nThe returned object:\n\n1. Always has a `development` property. `development.name` is\n   the user-specified branch that can be inherited by an individual repository\'s\n   branching model.\n2. Might have a `production` property. `production` will not\n   be present when `production` is disabled.\n   `production.name` is the user-specified branch that can be\n   inherited by an individual repository\'s branching model.\n3. Always has a `branch_types` array which contains all enabled branch\n   types.\n\nExample body:\n\n```\n{\n  "development": {\n    "name": "master",\n    "use_mainbranch": true\n  },\n  "production": {\n    "name": "production",\n    "use_mainbranch": false\n  },\n  "branch_types": [\n    {\n      "kind": "release",\n      "prefix": "release/"\n    },\n    {\n      "kind": "hotfix",\n      "prefix": "hotfix/"\n    },\n    {\n      "kind": "feature",\n      "prefix": "feature/"\n    },\n    {\n      "kind": "bugfix",\n      "prefix": "bugfix/"\n    }\n  ],\n  "type": "project_branching_model",\n  "links": {\n    "self": {\n      "href": "https://api.bitbucket.org/.../branching-model"\n    }\n  }\n}\n```',
      operationId: 'getWorkspacesByWorkspaceProjectsByProject_keyBranchingModel',
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyBranchingModelSettingsParams,
      response: { 200: 'BranchingModelSettings', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Branching model'],
        summary: 'Get the branching model config for a project',
        description:
          'Return the branching model configuration for a project. The returned\nobject:\n\n1. Always has a `development` property for the development branch.\n2. Always a `production` property for the production branch. The\n   production branch can be disabled.\n3. The `branch_types` contains all the branch types.\n\n\nThis is the raw configuration for the branching model. A client\nwishing to see the branching model with its actual current branches may find the\n[active model API](#api-workspaces-workspace-projects-project-key-branching-model-get)\nmore useful.\n\nExample body:\n\n```\n{\n  "development": {\n    "name": null,\n    "use_mainbranch": true\n  },\n  "production": {\n    "name": "production",\n    "use_mainbranch": false,\n    "enabled": false\n  },\n  "branch_types": [\n    {\n      "kind": "release",\n      "enabled": true,\n      "prefix": "release/"\n    },\n    {\n      "kind": "hotfix",\n      "enabled": true,\n      "prefix": "hotfix/"\n    },\n    {\n      "kind": "feature",\n      "enabled": true,\n      "prefix": "feature/"\n    },\n    {\n      "kind": "bugfix",\n      "enabled": false,\n      "prefix": "bugfix/"\n    }\n  ],\n  "type": "branching_model_settings",\n  "links": {\n    "self": {\n      "href": "https://api.bitbucket.org/.../branching-model/settings"\n    }\n  }\n}\n```',
        operationId: 'getWorkspacesByWorkspaceProjectsByProject_keyBranchingModelSettings',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.putWorkspacesByWorkspaceProjectsByProject_keyBranchingModelSettingsParams,
      response: {
        200: 'BranchingModelSettings',
        400: 'Error',
        401: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Branching model'],
        summary: 'Update the branching model config for a project',
        description:
          'Update the branching model configuration for a project.\n\nThe `development` branch can be configured to a specific branch or to\ntrack the main branch. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`development` property will leave the development branch unchanged.\n\nThe `production` branch can be a specific branch, the main\nbranch or disabled. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. The `enabled` property can be used to enable (`true`)\nor disable (`false`) it. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`production` property will leave the production branch unchanged.\n\nThe `branch_types` property contains the branch types to be updated.\nOnly the branch types passed will be updated. All updates will be\nrejected if it would leave the branching model in an invalid state.\nFor branch types this means that:\n\n1. The prefixes for all enabled branch types are valid. For example,\n   it is not possible to use \'*\' inside a Git prefix.\n2. A prefix of an enabled branch type must not be a prefix of another\n   enabled branch type. This is to ensure that a branch can be easily\n   classified by its prefix unambiguously.\n\nIt is possible to store an invalid prefix if that branch type would be\nleft disabled. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. Each branch type must\nhave a `kind` property to identify it.\n\nExample Body:\n\n```\n    {\n      "development": {\n        "use_mainbranch": true\n      },\n      "production": {\n        "enabled": true,\n        "use_mainbranch": false,\n        "name": "production"\n      },\n      "branch_types": [\n        {\n          "kind": "bugfix",\n          "enabled": true,\n          "prefix": "bugfix/"\n        },\n        {\n          "kind": "feature",\n          "enabled": true,\n          "prefix": "feature/"\n        },\n        {\n          "kind": "hotfix",\n          "prefix": "hotfix/"\n        },\n        {\n          "kind": "release",\n          "enabled": false,\n        }\n      ]\n    }\n```',
        operationId: 'putWorkspacesByWorkspaceProjectsByProject_keyBranchingModelSettings',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .get('/workspaces/:workspace/projects/:project_key/default-reviewers', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersParams,
    response: { 200: 'PaginatedDefaultReviewerAndType', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects'],
      summary: 'List the default reviewers in a project',
      description:
        'Return a list of all default reviewers for a project. This is a list of users that will be added as default\nreviewers to pull requests for any repository within the project.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../projects/.../default-reviewers | jq .\n{\n    "pagelen": 10,\n    "values": [\n        {\n            "user": {\n                "display_name": "Davis Lee",\n                "uuid": "{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}"\n            },\n            "reviewer_type": "project",\n            "type": "default_reviewer"\n        },\n        {\n            "user": {\n                "display_name": "Jorge Rodriguez",\n                "uuid": "{1aa43376-260d-4a0b-9660-f62672b9655d}"\n            },\n            "reviewer_type": "project",\n            "type": "default_reviewer"\n        }\n    ],\n    "page": 1,\n    "size": 2\n}\n```',
      operationId: 'getWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewers',
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_userParams,
      response: { 200: 'User', 400: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Projects'],
        summary: 'Get a default reviewer',
        description:
          'Returns the specified default reviewer.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n{\n    "display_name": "Davis Lee",\n    "type": "user",\n    "uuid": "{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}"\n}\n```',
        operationId: 'getWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_user',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.putWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_userParams,
      response: { 204: 'User', 400: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Projects'],
        summary: 'Add the specific user as a default reviewer for the project',
        description:
          "Adds the specified user to the project's list of default reviewers. The method is\nidempotent. Accepts an optional body containing the `uuid` of the user to be added.\n\nExample:\n```\n$ curl -XPUT https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n-d { 'uuid': '{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}' }\n\nHTTP/1.1 204\n```",
        operationId: 'putWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_user',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.deleteWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_userParams,
      response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Projects'],
        summary: "Remove the specific user from the project's default reviewers",
        description:
          'Removes a default reviewer from the project.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n\nHTTP/1.1 204\n```',
        operationId:
          'deleteWorkspacesByWorkspaceProjectsByProject_keyDefaultReviewersBySelected_user',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .get('/workspaces/:workspace/projects/:project_key/deploy-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyDeployKeysParams,
    response: { 200: 'PaginatedProjectDeployKeys', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Deployments'],
      summary: 'List project deploy keys',
      description:
        'Returns all deploy keys belonging to a project.\n\nExample:\n```\n$ curl -H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys\n\nOutput:\n{\n    "pagelen":10,\n    "values":[\n        {\n            "comment":"thakseth@C02W454JHTD8",\n            "last_used":null,\n            "links":{\n                "self":{\n                    "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234"\n                }\n            },\n            "label":"test",\n            "project":{\n                "links":{\n                    "self":{\n                        "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT"\n                    }\n                },\n                "type":"project",\n                "name":"cooperative standard",\n                "key":"TEST_PROJECT",\n                "uuid":"{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}"\n            },\n            "created_on":"2021-07-28T21:20:19.491721+00:00",\n            "key":"ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDX5yfMOEw6HG9jKTYTisbmDTJ4MCUTSVGr5e4OWvY3UuI2A6F8SdzQqa2f5BABA/4g5Sk5awJrYHlNu3EzV1V2I44tR3A4fnZAG71ZKyDPi1wvdO7UYmFgxV/Vd18H9QZFFjICGDM7W0PT2mI0kON/jN3qNWi+GiB/xgaeQKSqynysdysDp8lnnI/8Sh3ikURP9UP83ShRCpAXszOUNaa+UUlcYQYBDLIGowsg51c4PCkC3DNhAMxppkNRKoSOWwyl+oRVXHSDylkiJSBHW3HH4Q6WHieD54kGrjbhWBKdnnxKX7QAAZBDseY+t01N36m6/ljvXSUEcBWtHxBYye0r",\n            "type":"project_deploy_key",\n            "id":1234\n        }\n    ],\n    "page":1,\n    "size":1\n}\n```',
      operationId: 'getWorkspacesByWorkspaceProjectsByProject_keyDeployKeys',
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/workspaces/:workspace/projects/:project_key/deploy-keys', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.postWorkspacesByWorkspaceProjectsByProject_keyDeployKeysParams,
    response: { 200: 'ProjectDeployKey', 400: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Deployments'],
      summary: 'Create a project deploy key',
      description:
        'Create a new deploy key in a project.\n\nExample:\n```\n$ curl -XPOST \\\n-H "Authorization <auth header>" \\\n-H "Content-type: application/json" \\\nhttps://api.bitbucket.org/2.0/workspaces/jzeng/projects/JZ/deploy-keys/ -d \\\n\'{\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5 mleu@C02W454JHTD8",\n    "label": "mydeploykey"\n}\'\n\nOutput:\n{\n    "comment": "mleu@C02W454JHTD8",\n    "last_used": null,\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/workspaces/testadfsa/projects/ASDF/deploy-keys/5/"\n        }\n    },\n    "label": "myprojectkey",\n    "project": {\n        ...\n    },\n    "created_on": "2021-08-10T05:28:00.570859+00:00",\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5",\n    "type": "project_deploy_key",\n    "id": 5\n}\n```',
      operationId: 'postWorkspacesByWorkspaceProjectsByProject_keyDeployKeys',
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyDeployKeysByKey_idParams,
    response: { 200: 'ProjectDeployKey', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Deployments'],
      summary: 'Get a project deploy key',
      description:
        'Returns the deploy key belonging to a specific key ID.\n\nExample:\n```\n$ curl -H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234\n\nOutput:\n{\n    "pagelen":10,\n    "values":[\n        {\n            "comment":"thakseth@C02W454JHTD8",\n            "last_used":null,\n            "links":{\n                "self":{\n                    "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234"\n                }\n            },\n            "label":"test",\n            "project":{\n                "links":{\n                    "self":{\n                        "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT"\n                    }\n                },\n                "type":"project",\n                "name":"cooperative standard",\n                "key":"TEST_PROJECT",\n                "uuid":"{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}"\n            },\n            "created_on":"2021-07-28T21:20:19.491721+00:00",\n            "key":"ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDX5yfMOEw6HG9jKTYTisbmDTJ4MCUTSVGr5e4OWvY3UuI2A6F8SdzQqa2f5BABA/4g5Sk5awJrYHlNu3EzV1V2I44tR3A4fnZAG71ZKyDPi1wvdO7UYmFgxV/Vd18H9QZFFjICGDM7W0PT2mI0kON/jN3qNWi+GiB/xgaeQKSqynysdysDp8lnnI/8Sh3ikURP9UP83ShRCpAXszOUNaa+UUlcYQYBDLIGowsg51c4PCkC3DNhAMxppkNRKoSOWwyl+oRVXHSDylkiJSBHW3HH4Q6WHieD54kGrjbhWBKdnnxKX7QAAZBDseY+t01N36m6/ljvXSUEcBWtHxBYye0r",\n            "type":"project_deploy_key",\n            "id":1234\n        }\n    ],\n}\n```',
      operationId: 'getWorkspacesByWorkspaceProjectsByProject_keyDeployKeysByKey_id',
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      WorkspacesModel.deleteWorkspacesByWorkspaceProjectsByProject_keyDeployKeysByKey_idParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Deployments'],
      summary: 'Delete a deploy key from a project',
      description:
        'This deletes a deploy key from a project.\n\nExample:\n```\n$ curl -XDELETE \\\n-H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/jzeng/projects/JZ/deploy-keys/1234\n```',
      operationId: 'deleteWorkspacesByWorkspaceProjectsByProject_keyDeployKeysByKey_id',
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/search/code', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.searchWorkspaceParams,
    query: WorkspacesModel.searchWorkspaceQuery,
    response: { 200: 'SearchResultPage', 400: 'Error', 404: 'Error', 429: 'Error' },
    detail: {
      tags: ['Search'],
      summary: 'Search for code in a workspace',
      description:
        'Search for code in the repositories of the specified workspace.\n\nSearching across all repositories:\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/workspace_slug_or_uuid/search/code?search_query=foo\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 2,\n      "content_matches": [\n        {\n          "lines": [\n            {\n              "line": 2,\n              "segments": []\n            },\n            {\n              "line": 3,\n              "segments": [\n                {\n                  "text": "def "\n                },\n                {\n                  "text": "foo",\n                  "match": true\n                },\n                {\n                  "text": "():"\n                }\n              ]\n            },\n            {\n              "line": 4,\n              "segments": [\n                {\n                  "text": "    print(\\"snek\\")"\n                }\n              ]\n            },\n            {\n              "line": 5,\n              "segments": []\n            }\n          ]\n        }\n      ],\n      "path_matches": [\n        {\n          "text": "src/"\n        },\n        {\n          "text": "foo",\n          "match": true\n        },\n        {\n          "text": ".py"\n        }\n      ],\n      "file": {\n        "path": "src/foo.py",\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        }\n      }\n    }\n  ]\n}\n```\n\nNote that searches can match in the file\'s text (`content_matches`),\nthe path (`path_matches`), or both as in the example above.\n\nYou can use the same syntax for the search query as in the UI, e.g.\nto only search within a specific repository:\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/my-workspace/search/code?search_query=foo+repo:demo\'\n# results from the "demo" repository\n```\n\nSimilar to other APIs, you can request more fields using a\n`fields` query parameter. E.g. to get some more information about\nthe repository of matched files (the `%2B` is a URL-encoded `+`):\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/my-workspace/search/code\'\\\n     \'?search_query=foo&fields=%2Bvalues.file.commit.repository\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 1,\n      "content_matches": [...],\n      "path_matches": [...],\n      "file": {\n        "commit": {\n          "type": "commit",\n          "hash": "ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b",\n          "links": {\n            "self": {\n              "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/commit/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            },\n            "html": {\n              "href": "https://bitbucket.org/my-workspace/demo/commits/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            }\n          },\n          "repository": {\n            "name": "demo",\n            "type": "repository",\n            "full_name": "my-workspace/demo",\n            "links": {\n              "self": {\n                "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo"\n              },\n              "html": {\n                "href": "https://bitbucket.org/my-workspace/demo"\n              },\n              "avatar": {\n                "href": "https://bytebucket.org/ravatar/%7B850e1749-781a-4115-9316-df39d0600e7a%7D?ts=default"\n              }\n            },\n            "uuid": "{850e1749-781a-4115-9316-df39d0600e7a}"\n          }\n        },\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        },\n        "path": "src/foo.py"\n      }\n    }\n  ]\n}\n```\n\nTry `fields=%2Bvalues.*.*.*.*` to get an idea what\'s possible.\n',
      operationId: 'searchWorkspace',
    },
  })
