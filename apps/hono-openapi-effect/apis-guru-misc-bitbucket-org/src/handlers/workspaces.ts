import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BranchingModelSettingsSchema,
  ErrorSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedProjectDeployKeysSchema,
  PaginatedProjectsSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  PaginatedWorkspaceMembershipsSchema,
  PaginatedWorkspacesSchema,
  PipelineVariableSchema,
  ProjectSchema,
  ProjectBranchingModelSchema,
  ProjectDeployKeySchema,
  SearchResultPageSchema,
  UserSchema,
  WebhookSubscriptionSchema,
  WorkspaceSchema,
  WorkspaceMembershipSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    describeRoute({
      description:
        'Returns a list of workspaces accessible by the authenticated user.\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces\n\n{\n  "pagelen": 10,\n  "page": 1,\n  "size": 1,\n  "values": [\n    {\n        "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n        "links": {\n            "owners": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/members?q=permission%3D%22owner%22"\n            },\n            "self": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1"\n            },\n            "repositories": {\n                "href": "https://api.bitbucket.org/2.0/repositories/bbworkspace1"\n            },\n            "snippets": {\n                "href": "https://api.bitbucket.org/2.0/snippets/bbworkspace1"\n            },\n            "html": {\n                "href": "https://bitbucket.org/bbworkspace1/"\n            },\n            "avatar": {\n                "href": "https://bitbucket.org/workspaces/bbworkspace1/avatar/?ts=1543465801"\n            },\n            "members": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/members"\n            },\n            "projects": {\n                "href": "https://api.bitbucket.org/2.0/workspaces/bbworkspace1/projects"\n            }\n        },\n        "created_on": "2018-11-14T19:15:05.058566+00:00",\n        "type": "workspace",\n        "slug": "bbworkspace1",\n        "is_private": true,\n        "name": "Atlassian Bitbucket"\n    }\n  ]\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering) by\nworkspace or permission by adding the following query string parameters:\n\n* `q=slug="bbworkspace1"` or `q=is_private=true`\n* `sort=created_on`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWorkspacesSchema)),
            },
          },
          description: 'The list of workspaces accessible by the authenticated user.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The request wasn't authenticated.",
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'List workspaces for user',
      tags: ['Workspaces'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(Schema.Literals(['owner', 'collaborator', 'member'])),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace',
    describeRoute({
      description: 'Returns the requested workspace.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WorkspaceSchema)) },
          },
          description: 'The workspace.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If no workspace exists for the specified name or UUID.',
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a workspace',
      tags: ['Workspaces'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks',
    describeRoute({
      description: 'Returns a paginated list of webhooks installed on this workspace.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWebhookSubscriptionsSchema)),
            },
          },
          description: 'The paginated list of installed webhooks.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user is not an owner on the specified workspace.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified workspace does not exist.',
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
      summary: 'List webhooks for a workspace',
      tags: ['Workspaces', 'Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/hooks',
    describeRoute({
      description:
        'Creates a new webhook on the specified workspace.\n\nWorkspace webhooks are fired for events from all repositories contained\nby that workspace.\n\nExample:\n\n```\n$ curl -X POST -u credentials -H \'Content-Type: application/json\'\n  https://api.bitbucket.org/2.0/workspaces/my-workspace/hooks\n  -d \'\n    {\n      "description": "Webhook Description",\n      "url": "https://example.com/",\n      "active": true,\n      "events": [\n        "repo:push",\n        "issue:created",\n        "issue:updated"\n      ]\n    }\'\n```\n\nThis call requires the webhook scope, as well as any scope\nthat applies to the events that the webhook subscribes to. In the\nexample above that means: `webhook`, `repository` and `issue`.\n\nThe `url` must properly resolve and cannot be an internal, non-routed address.\n\nOnly workspace owners can install webhooks on workspaces.',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
          description: 'If the webhook was registered successfully.',
          headers: {
            Location: {
              description: 'The URL of new newly created webhook.',
              schema: { type: 'string' },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'If the authenticated user does not have permission to install webhooks on the specified workspace.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified workspace does not exist.',
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
      summary: 'Create a webhook for a workspace',
      tags: ['Workspaces', 'Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks/:uid',
    describeRoute({
      description: 'Returns the webhook with the specified id installed on the given\nworkspace.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
          description: 'The webhook subscription object.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the webhook or workspace does not exist.',
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a webhook for a workspace',
      tags: ['Workspaces', 'Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String, workspace: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/hooks/:uid',
    describeRoute({
      description:
        'Updates the specified webhook subscription.\n\nThe following properties can be mutated:\n\n* `description`\n* `url`\n* `active`\n* `events`',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
          description: 'The webhook subscription object.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have permission to update the webhook.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the webhook or workspace does not exist.',
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
      summary: 'Update a webhook for a workspace',
      tags: ['Workspaces', 'Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String, workspace: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/hooks/:uid',
    describeRoute({
      description: 'Deletes the specified webhook subscription from the given workspace.',
      responses: {
        '204': { description: 'When the webhook was deleted successfully' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have permission to delete the webhook.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the webhook or workspace does not exist.',
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
      summary: 'Delete a webhook for a workspace',
      tags: ['Workspaces', 'Webhooks'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String, workspace: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members',
    describeRoute({
      description: 'Returns all members of the requested workspace.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWorkspaceMembershipsSchema)),
            },
          },
          description: 'The list of users that are part of a workspace.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The request wasn't authenticated.",
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'List users in a workspace',
      tags: ['Workspaces'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members/:member',
    describeRoute({
      description:
        'Returns the workspace membership, which includes\na `User` object for the member and a `Workspace` object\nfor the requested workspace.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceMembershipSchema)),
            },
          },
          description: 'The user that is part of a workspace.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The request wasn't authenticated.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'A workspace cannot be found, or a user cannot be found, or the user is not a a member of the workspace.',
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get user membership for a workspace',
      tags: ['Workspaces'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ member: Schema.String, workspace: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions',
    describeRoute({
      description:
        'Returns the list of members in a workspace\nand their permission levels.\nPermission can be:\n* `owner`\n* `collaborator`\n* `member`\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**\n\nExample:\n\n```\n$ curl -X https://api.bitbucket.org/2.0/workspaces/bbworkspace1/permissions\n\n{\n    "pagelen": 10,\n    "values": [\n        {\n            "permission": "owner",\n            "type": "workspace_membership",\n            "user": {\n                "type": "user",\n                "uuid": "{470c176d-3574-44ea-bb41-89e8638bcca4}",\n                "display_name": "Erik van Zijst",\n            },\n            "workspace": {\n                "type": "workspace",\n                "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n                "slug": "bbworkspace1",\n                "name": "Atlassian Bitbucket",\n            }\n        },\n        {\n            "permission": "member",\n            "type": "workspace_membership",\n            "user": {\n                "type": "user",\n                "nickname": "seanaty",\n                "display_name": "Sean Conaty",\n                "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n            },\n            "workspace": {\n                "type": "workspace",\n                "uuid": "{a15fb181-db1f-48f7-b41f-e1eff06929d6}",\n                "slug": "bbworkspace1",\n                "name": "Atlassian Bitbucket",\n            }\n        }\n    ],\n    "page": 1,\n    "size": 2\n}\n```\n\nResults may be further [filtered](/cloud/bitbucket/rest/intro/#filtering) by\npermission by adding the following query string parameters:\n\n* `q=permission="owner"`',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWorkspaceMembershipsSchema)),
            },
          },
          description:
            'The list of users that are part of a workspace, along with their permission.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The request wasn't authenticated.",
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'List user permissions in a workspace',
      tags: ['Workspaces'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories',
    describeRoute({
      description:
        'Returns an object for each repository permission for all of a\nworkspace\'s repositories.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the team may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/permissions/repositories\n\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Erik van Zijst",\n        "uuid": "{d301aafa-d676-4ee0-88be-962be7417567}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "admin"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Sean Conaty",\n        "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "write"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Jeff Zeng",\n        "uuid": "{47f92a9a-c3a3-4d0b-bc4e-782a969c5c72}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "whee",\n        "full_name": "atlassian_tutorial/whee",\n        "uuid": "{30ba25e9-51ff-4555-8dd0-fc7ee2fa0895}"\n      },\n      "permission": "admin"\n    }\n  ],\n  "page": 1,\n  "size": 3\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby repository, user, or permission by adding the following query string\nparameters:\n\n* `q=repository.name="geordi"` or `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRepositoryPermissionsSchema)),
            },
          },
          description: "List of workspace's repository permissions.",
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The requesting user isn't an admin of the workspace.",
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
      summary: 'List all repository permissions for a workspace',
      tags: ['Workspaces'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/permissions/repositories/:repo_slug',
    describeRoute({
      description:
        'Returns an object for the repository permission of each user in the\nrequested repository.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the repository may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nExample:\n\n```\n$ curl https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/permissions/repositories/geordi\n\n{\n  "pagelen": 10,\n  "values": [\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Erik van Zijst",\n        "uuid": "{d301aafa-d676-4ee0-88be-962be7417567}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "admin"\n    },\n    {\n      "type": "repository_permission",\n      "user": {\n        "type": "user",\n        "display_name": "Sean Conaty",\n        "uuid": "{504c3b62-8120-4f0c-a7bc-87800b9d6f70}"\n      },\n      "repository": {\n        "type": "repository",\n        "name": "geordi",\n        "full_name": "atlassian_tutorial/geordi",\n        "uuid": "{85d08b4e-571d-44e9-a507-fa476535aa98}"\n      },\n      "permission": "write"\n    }\n  ],\n  "page": 1,\n  "size": 2\n}\n```\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby user, or permission by adding the following query string parameters:\n\n* `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRepositoryPermissionsSchema)),
            },
          },
          description: 'The repository permission for all users in this repository.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The requesting user isn't an admin of the repository.",
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
      summary: 'List a repository permissions for a workspace',
      tags: ['Workspaces'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ repo_slug: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/.well-known/openid-configuration',
    describeRoute({
      description:
        'This is part of OpenID Connect for Pipelines, see https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/',
      operationId: 'getOIDCConfiguration',
      responses: {
        '200': { description: 'The OpenID configuration' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The workspace was not found.',
        },
      },
      summary: 'Get OpenID configuration for OIDC in Pipelines',
      tags: ['Pipelines'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/keys.json',
    describeRoute({
      description:
        'This is part of OpenID Connect for Pipelines, see https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/',
      operationId: 'getOIDCKeys',
      responses: {
        '200': { description: 'The keys in JSON web key format' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The workspace was not found.',
        },
      },
      summary: 'Get keys for OIDC in Pipelines',
      tags: ['Pipelines'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables',
    describeRoute({
      description: 'Find workspace level variables.',
      operationId: 'getPipelineVariablesForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema)),
            },
          },
          description: 'The found workspace level variables.',
        },
      },
      summary: 'List variables for a workspace',
      tags: ['Pipelines'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/variables',
    describeRoute({
      description: 'Create a workspace level variable.',
      operationId: 'createPipelineVariableForWorkspace',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
          description: 'The created variable.',
          headers: {
            Location: {
              description: 'The URL of the newly created pipeline variable.',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The workspace does not exist.',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'A variable with the provided key already exists.',
        },
      },
      summary: 'Create a variable for a workspace',
      tags: ['Pipelines'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    describeRoute({
      description: 'Retrieve a workspace level variable.',
      operationId: 'getPipelineVariableForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
          description: 'The variable.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The workspace or variable with the given UUID was not found.',
        },
      },
      summary: 'Get variable for a workspace',
      tags: ['Pipelines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    describeRoute({
      description: 'Update a workspace level variable.',
      operationId: 'updatePipelineVariableForWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
          description: 'The variable was updated.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The workspace or the variable was not found.',
        },
      },
      summary: 'Update variable for a workspace',
      tags: ['Pipelines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    describeRoute({
      description: 'Delete a workspace level variable.',
      operationId: 'deletePipelineVariableForWorkspace',
      responses: {
        '204': { description: 'The variable was deleted' },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'The workspace or the variable with the provided UUID does not exist.',
        },
      },
      summary: 'Delete a variable for a workspace',
      tags: ['Pipelines'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, variable_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects',
    describeRoute({
      description: 'Returns the list of projects in this workspace.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedProjectsSchema)),
            },
          },
          description: 'The list of projects in this workspace.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "A workspace doesn't exist at this location.",
        },
      },
      security: [{ oauth2: ['project'] }, { basic: [] }, { api_key: [] }],
      summary: 'List projects in a workspace',
      tags: ['Workspaces'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects',
    describeRoute({
      description:
        'Creates a new project.\n\nNote that the avatar has to be embedded as either a data-url\nor a URL to an external image as shown in the examples below:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "data:image/gif;base64,R0lGODlhEAAQAMQAAORHHOVSKudfOulrSOp3WOyDZu6QdvCchPGolfO0o/..."\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/teams/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```\n\nor even:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "http://i.imgur.com/72tRx4w.gif"\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/teams/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'A new project has been created.',
          headers: {
            Location: {
              description: 'The location of the newly created project',
              schema: { type: 'string' },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The requesting user isn't authorized to create the project.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "A workspace doesn't exist at this location.",
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Create a project in a workspace',
      tags: ['Projects'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ProjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key',
    describeRoute({
      description: 'Returns the requested project.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'The project that is part of a workspace.',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The request wasn't authenticated.",
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The requesting user isn't authorized to access the project.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "A project isn't hosted at this location.",
        },
      },
      security: [{ oauth2: ['project'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a project for a workspace',
      tags: ['Projects', 'Workspaces'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key',
    describeRoute({
      description:
        'Since this endpoint can be used to both update and to create a\nproject, the request body depends on the intent.\n\n#### Creation\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The `key` should not be specified in the body of request\n(since it is already present in the URL). The `name` is required,\neverything else is optional.\n\n#### Update\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The key is not required in the body (since it is already in\nthe URL). The key may be specified in the body, if the intent is\nto change the key itself. In such a scenario, the location of the\nproject is changed and is returned in the `Location` header of the\nresponse.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'The existing project is has been updated.',
          headers: {
            Location: {
              description:
                'The location of the project. This header is only provided\nwhen the project key is updated.',
              schema: { type: 'string' },
            },
          },
        },
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
          description: 'A new project has been created.',
          headers: {
            Location: {
              description: 'The location of the newly created project',
              schema: { type: 'string' },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "The requesting user isn't authorized to update or create the project.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            "A workspace doesn't exist at the location. Note that the project's absence from this location doesn't raise a 404, since a PUT at a non-existent location can be used to create a new project.",
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Update a project for a workspace',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ProjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key',
    describeRoute({
      description:
        'Deletes this project. This is an irreversible operation.\n\nYou cannot delete a project that still contains repositories.\nTo delete the project, [delete](/cloud/bitbucket/rest/api-group-repositories/#api-repositories-workspace-repo-slug-delete)\nor transfer the repositories first.\n\nExample:\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/bbworkspace1/PROJ\n```',
      responses: {
        '204': { description: 'Successful deletion.' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            "The requesting user isn't authorized to delete the project or the project isn't empty.",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: "A project isn't hosted at this location.",
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Delete a project for a workspace',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model',
    describeRoute({
      description:
        'Return the branching model set at the project level. This view is\nread-only. The branching model settings can be changed using the\n[settings](#api-workspaces-workspace-projects-project-key-branching-model-settings-get)\nAPI.\n\nThe returned object:\n\n1. Always has a `development` property. `development.name` is\n   the user-specified branch that can be inherited by an individual repository\'s\n   branching model.\n2. Might have a `production` property. `production` will not\n   be present when `production` is disabled.\n   `production.name` is the user-specified branch that can be\n   inherited by an individual repository\'s branching model.\n3. Always has a `branch_types` array which contains all enabled branch\n   types.\n\nExample body:\n\n```\n{\n  "development": {\n    "name": "master",\n    "use_mainbranch": true\n  },\n  "production": {\n    "name": "production",\n    "use_mainbranch": false\n  },\n  "branch_types": [\n    {\n      "kind": "release",\n      "prefix": "release/"\n    },\n    {\n      "kind": "hotfix",\n      "prefix": "hotfix/"\n    },\n    {\n      "kind": "feature",\n      "prefix": "feature/"\n    },\n    {\n      "kind": "bugfix",\n      "prefix": "bugfix/"\n    }\n  ],\n  "type": "project_branching_model",\n  "links": {\n    "self": {\n      "href": "https://api.bitbucket.org/.../branching-model"\n    }\n  }\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectBranchingModelSchema)),
            },
          },
          description: 'The branching model object',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the request was not authenticated',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have read access to the project',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the project does not exist',
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get the branching model for a project',
      tags: ['Branching model'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    describeRoute({
      description:
        'Return the branching model configuration for a project. The returned\nobject:\n\n1. Always has a `development` property for the development branch.\n2. Always a `production` property for the production branch. The\n   production branch can be disabled.\n3. The `branch_types` contains all the branch types.\n\n\nThis is the raw configuration for the branching model. A client\nwishing to see the branching model with its actual current branches may find the\n[active model API](#api-workspaces-workspace-projects-project-key-branching-model-get)\nmore useful.\n\nExample body:\n\n```\n{\n  "development": {\n    "name": null,\n    "use_mainbranch": true\n  },\n  "production": {\n    "name": "production",\n    "use_mainbranch": false,\n    "enabled": false\n  },\n  "branch_types": [\n    {\n      "kind": "release",\n      "enabled": true,\n      "prefix": "release/"\n    },\n    {\n      "kind": "hotfix",\n      "enabled": true,\n      "prefix": "hotfix/"\n    },\n    {\n      "kind": "feature",\n      "enabled": true,\n      "prefix": "feature/"\n    },\n    {\n      "kind": "bugfix",\n      "enabled": false,\n      "prefix": "bugfix/"\n    }\n  ],\n  "type": "branching_model_settings",\n  "links": {\n    "self": {\n      "href": "https://api.bitbucket.org/.../branching-model/settings"\n    }\n  }\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchingModelSettingsSchema)),
            },
          },
          description: 'The branching model configuration',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the request was not authenticated',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have admin access to the project',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the project does not exist',
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get the branching model config for a project',
      tags: ['Branching model'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/branching-model/settings',
    describeRoute({
      description:
        'Update the branching model configuration for a project.\n\nThe `development` branch can be configured to a specific branch or to\ntrack the main branch. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`development` property will leave the development branch unchanged.\n\nThe `production` branch can be a specific branch, the main\nbranch or disabled. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. The `enabled` property can be used to enable (`true`)\nor disable (`false`) it. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`production` property will leave the production branch unchanged.\n\nThe `branch_types` property contains the branch types to be updated.\nOnly the branch types passed will be updated. All updates will be\nrejected if it would leave the branching model in an invalid state.\nFor branch types this means that:\n\n1. The prefixes for all enabled branch types are valid. For example,\n   it is not possible to use \'*\' inside a Git prefix.\n2. A prefix of an enabled branch type must not be a prefix of another\n   enabled branch type. This is to ensure that a branch can be easily\n   classified by its prefix unambiguously.\n\nIt is possible to store an invalid prefix if that branch type would be\nleft disabled. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. Each branch type must\nhave a `kind` property to identify it.\n\nExample Body:\n\n```\n    {\n      "development": {\n        "use_mainbranch": true\n      },\n      "production": {\n        "enabled": true,\n        "use_mainbranch": false,\n        "name": "production"\n      },\n      "branch_types": [\n        {\n          "kind": "bugfix",\n          "enabled": true,\n          "prefix": "bugfix/"\n        },\n        {\n          "kind": "feature",\n          "enabled": true,\n          "prefix": "feature/"\n        },\n        {\n          "kind": "hotfix",\n          "prefix": "hotfix/"\n        },\n        {\n          "kind": "release",\n          "enabled": false,\n        }\n      ]\n    }\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchingModelSettingsSchema)),
            },
          },
          description: 'The updated branching model configuration',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the request contains an invalid branching model configuration',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the request was not authenticated',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have admin access to the project',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the project does not exist',
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Update the branching model config for a project',
      tags: ['Branching model'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers',
    describeRoute({
      description:
        'Return a list of all default reviewers for a project. This is a list of users that will be added as default\nreviewers to pull requests for any repository within the project.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../projects/.../default-reviewers | jq .\n{\n    "pagelen": 10,\n    "values": [\n        {\n            "user": {\n                "display_name": "Davis Lee",\n                "uuid": "{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}"\n            },\n            "reviewer_type": "project",\n            "type": "default_reviewer"\n        },\n        {\n            "user": {\n                "display_name": "Jorge Rodriguez",\n                "uuid": "{1aa43376-260d-4a0b-9660-f62672b9655d}"\n            },\n            "reviewer_type": "project",\n            "type": "default_reviewer"\n        }\n    ],\n    "page": 1,\n    "size": 2\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDefaultReviewerAndTypeSchema)),
            },
          },
          description: 'The list of project default reviewers',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have admin access to the project',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the workspace or project does not exist at this location',
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'List the default reviewers in a project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    describeRoute({
      description:
        'Returns the specified default reviewer.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n{\n    "display_name": "Davis Lee",\n    "type": "user",\n    "uuid": "{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}"\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'The specified user that is a default reviewer',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user is not a default reviewer for the project',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have admin access to the project',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user, project, or workspace does not exist',
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a default reviewer',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_key: Schema.String,
          selected_user: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    describeRoute({
      description:
        "Adds the specified user to the project's list of default reviewers. The method is\nidempotent. Accepts an optional body containing the `uuid` of the user to be added.\n\nExample:\n```\n$ curl -XPUT https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n-d { 'uuid': '{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}' }\n\nHTTP/1.1 204\n```",
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
          description: 'The specified user was added as a project default reviewer',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'If the specified user cannot be added as a default reviewer for the project',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have admin access to the project',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user, project, or workspace does not exist',
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Add the specific user as a default reviewer for the project',
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_key: Schema.String,
          selected_user: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/default-reviewers/:selected_user',
    describeRoute({
      description:
        'Removes a default reviewer from the project.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n\nHTTP/1.1 204\n```',
      responses: {
        '204': {
          description: 'The specified user was removed from the list of project default reviewers',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user is not a default reviewer for the project',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the authenticated user does not have admin access to the project',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified user, project, or workspace does not exist',
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: "Remove the specific user from the project's default reviewers",
      tags: ['Projects'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_key: Schema.String,
          selected_user: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    describeRoute({
      description:
        'Returns all deploy keys belonging to a project.\n\nExample:\n```\n$ curl -H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys\n\nOutput:\n{\n    "pagelen":10,\n    "values":[\n        {\n            "comment":"thakseth@C02W454JHTD8",\n            "last_used":null,\n            "links":{\n                "self":{\n                    "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234"\n                }\n            },\n            "label":"test",\n            "project":{\n                "links":{\n                    "self":{\n                        "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT"\n                    }\n                },\n                "type":"project",\n                "name":"cooperative standard",\n                "key":"TEST_PROJECT",\n                "uuid":"{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}"\n            },\n            "created_on":"2021-07-28T21:20:19.491721+00:00",\n            "key":"ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDX5yfMOEw6HG9jKTYTisbmDTJ4MCUTSVGr5e4OWvY3UuI2A6F8SdzQqa2f5BABA/4g5Sk5awJrYHlNu3EzV1V2I44tR3A4fnZAG71ZKyDPi1wvdO7UYmFgxV/Vd18H9QZFFjICGDM7W0PT2mI0kON/jN3qNWi+GiB/xgaeQKSqynysdysDp8lnnI/8Sh3ikURP9UP83ShRCpAXszOUNaa+UUlcYQYBDLIGowsg51c4PCkC3DNhAMxppkNRKoSOWwyl+oRVXHSDylkiJSBHW3HH4Q6WHieD54kGrjbhWBKdnnxKX7QAAZBDseY+t01N36m6/ljvXSUEcBWtHxBYye0r",\n            "type":"project_deploy_key",\n            "id":1234\n        }\n    ],\n    "page":1,\n    "size":1\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedProjectDeployKeysSchema)),
            },
          },
          description: 'Deploy keys matching the project',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'If the specified workspace or project is not accessible to the current user',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified workspace or project does not exist',
        },
      },
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'List project deploy keys',
      tags: ['Deployments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects/:project_key/deploy-keys',
    describeRoute({
      description:
        'Create a new deploy key in a project.\n\nExample:\n```\n$ curl -XPOST \\\n-H "Authorization <auth header>" \\\n-H "Content-type: application/json" \\\nhttps://api.bitbucket.org/2.0/workspaces/jzeng/projects/JZ/deploy-keys/ -d \\\n\'{\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5 mleu@C02W454JHTD8",\n    "label": "mydeploykey"\n}\'\n\nOutput:\n{\n    "comment": "mleu@C02W454JHTD8",\n    "last_used": null,\n    "links": {\n        "self": {\n            "href": "https://api.bitbucket.org/2.0/workspaces/testadfsa/projects/ASDF/deploy-keys/5/"\n        }\n    },\n    "label": "myprojectkey",\n    "project": {\n        ...\n    },\n    "created_on": "2021-08-10T05:28:00.570859+00:00",\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5",\n    "type": "project_deploy_key",\n    "id": 5\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectDeployKeySchema)),
            },
          },
          description: 'The project deploy key that was created',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Invalid deploy key inputs',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'If the specified workspace or project is not accessible to the current user',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified workspace or project does not exist',
        },
      },
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Create a project deploy key',
      tags: ['Deployments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ project_key: Schema.String, workspace: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    describeRoute({
      description:
        'Returns the deploy key belonging to a specific key ID.\n\nExample:\n```\n$ curl -H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234\n\nOutput:\n{\n    "pagelen":10,\n    "values":[\n        {\n            "comment":"thakseth@C02W454JHTD8",\n            "last_used":null,\n            "links":{\n                "self":{\n                    "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234"\n                }\n            },\n            "label":"test",\n            "project":{\n                "links":{\n                    "self":{\n                        "href":"https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT"\n                    }\n                },\n                "type":"project",\n                "name":"cooperative standard",\n                "key":"TEST_PROJECT",\n                "uuid":"{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}"\n            },\n            "created_on":"2021-07-28T21:20:19.491721+00:00",\n            "key":"ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDX5yfMOEw6HG9jKTYTisbmDTJ4MCUTSVGr5e4OWvY3UuI2A6F8SdzQqa2f5BABA/4g5Sk5awJrYHlNu3EzV1V2I44tR3A4fnZAG71ZKyDPi1wvdO7UYmFgxV/Vd18H9QZFFjICGDM7W0PT2mI0kON/jN3qNWi+GiB/xgaeQKSqynysdysDp8lnnI/8Sh3ikURP9UP83ShRCpAXszOUNaa+UUlcYQYBDLIGowsg51c4PCkC3DNhAMxppkNRKoSOWwyl+oRVXHSDylkiJSBHW3HH4Q6WHieD54kGrjbhWBKdnnxKX7QAAZBDseY+t01N36m6/ljvXSUEcBWtHxBYye0r",\n            "type":"project_deploy_key",\n            "id":1234\n        }\n    ],\n}\n```',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectDeployKeySchema)),
            },
          },
          description: 'Project deploy key matching the key ID',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'If the specified workspace or project is not accessible to the current user',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified workspace or project does not exist',
        },
      },
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Get a project deploy key',
      tags: ['Deployments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          project_key: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/deploy-keys/:key_id',
    describeRoute({
      description:
        'This deletes a deploy key from a project.\n\nExample:\n```\n$ curl -XDELETE \\\n-H "Authorization <auth header>" \\\nhttps://api.bitbucket.org/2.0/workspaces/jzeng/projects/JZ/deploy-keys/1234\n```',
      responses: {
        '204': { description: 'The project deploy key has been deleted' },
        '403': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'If the current user does not have permission to delete a key for the specified project',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'If the specified workspace, project, or project deploy key does not exist',
        },
      },
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
      summary: 'Delete a deploy key from a project',
      tags: ['Deployments'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key_id: Schema.String,
          project_key: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/search/code',
    describeRoute({
      description:
        'Search for code in the repositories of the specified workspace.\n\nSearching across all repositories:\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/workspace_slug_or_uuid/search/code?search_query=foo\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 2,\n      "content_matches": [\n        {\n          "lines": [\n            {\n              "line": 2,\n              "segments": []\n            },\n            {\n              "line": 3,\n              "segments": [\n                {\n                  "text": "def "\n                },\n                {\n                  "text": "foo",\n                  "match": true\n                },\n                {\n                  "text": "():"\n                }\n              ]\n            },\n            {\n              "line": 4,\n              "segments": [\n                {\n                  "text": "    print(\\"snek\\")"\n                }\n              ]\n            },\n            {\n              "line": 5,\n              "segments": []\n            }\n          ]\n        }\n      ],\n      "path_matches": [\n        {\n          "text": "src/"\n        },\n        {\n          "text": "foo",\n          "match": true\n        },\n        {\n          "text": ".py"\n        }\n      ],\n      "file": {\n        "path": "src/foo.py",\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        }\n      }\n    }\n  ]\n}\n```\n\nNote that searches can match in the file\'s text (`content_matches`),\nthe path (`path_matches`), or both as in the example above.\n\nYou can use the same syntax for the search query as in the UI, e.g.\nto only search within a specific repository:\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/my-workspace/search/code?search_query=foo+repo:demo\'\n# results from the "demo" repository\n```\n\nSimilar to other APIs, you can request more fields using a\n`fields` query parameter. E.g. to get some more information about\nthe repository of matched files (the `%2B` is a URL-encoded `+`):\n\n```\ncurl \'https://api.bitbucket.org/2.0/workspaces/my-workspace/search/code\'\\\n     \'?search_query=foo&fields=%2Bvalues.file.commit.repository\'\n{\n  "size": 1,\n  "page": 1,\n  "pagelen": 10,\n  "query_substituted": false,\n  "values": [\n    {\n      "type": "code_search_result",\n      "content_match_count": 1,\n      "content_matches": [...],\n      "path_matches": [...],\n      "file": {\n        "commit": {\n          "type": "commit",\n          "hash": "ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b",\n          "links": {\n            "self": {\n              "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/commit/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            },\n            "html": {\n              "href": "https://bitbucket.org/my-workspace/demo/commits/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b"\n            }\n          },\n          "repository": {\n            "name": "demo",\n            "type": "repository",\n            "full_name": "my-workspace/demo",\n            "links": {\n              "self": {\n                "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo"\n              },\n              "html": {\n                "href": "https://bitbucket.org/my-workspace/demo"\n              },\n              "avatar": {\n                "href": "https://bytebucket.org/ravatar/%7B850e1749-781a-4115-9316-df39d0600e7a%7D?ts=default"\n              }\n            },\n            "uuid": "{850e1749-781a-4115-9316-df39d0600e7a}"\n          }\n        },\n        "type": "commit_file",\n        "links": {\n          "self": {\n            "href": "https://api.bitbucket.org/2.0/repositories/my-workspace/demo/src/ad6964b5fe2880dbd9ddcad1c89000f1dbcbc24b/src/foo.py"\n          }\n        },\n        "path": "src/foo.py"\n      }\n    }\n  ]\n}\n```\n\nTry `fields=%2Bvalues.*.*.*.*` to get an idea what\'s possible.\n',
      operationId: 'searchWorkspace',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResultPageSchema)),
            },
          },
          description: 'Successful search',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            "If the search request was invalid due to one of the\nfollowing reasons:\n\n* the specified type of target account doesn''t match the actual\naccount type;\n\n* malformed pagination properties;\n\n* missing or malformed search query, in the latter case an error\nkey will be returned in `error.data.key` property.\n",
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'Search is not enabled for the requested workspace, navigate to [https://bitbucket.org/search](https://bitbucket.org/search) to turn it on',
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Too many requests, try again later',
        },
      },
      summary: 'Search for code in a workspace',
      tags: ['Search'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search_query: Schema.String,
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pagelen: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
