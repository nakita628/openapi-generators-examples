import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  WebhookSubscriptionSchema,
  PaginatedWebhookSubscriptionsSchema,
  PipelineVariableSchema,
  PaginatedPipelineVariablesSchema,
  PipelineRunnerSchema,
  PaginatedPipelineRunnersSchema,
  PaginatedPullrequestsSchema,
  BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
  ErrorSchema,
  ProjectBranchingModelSchema,
  BranchingModelSettingsSchema,
  ProjectGroupPermissionSchema,
  PaginatedProjectGroupPermissionsSchema,
  PaginatedProjectUserPermissionsSchema,
  PaginatedRepositoryPermissionsSchema,
  ProjectUserPermissionSchema,
  PaginatedProjectsSchema,
  ProjectSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedProjectDeployKeysSchema,
  ProjectDeployKeySchema,
  PaginatedWorkspaceMembershipsSchema,
  WorkspaceMembershipSchema,
  WorkspaceSchema,
  UserSchema,
} from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspace',
    describeRoute({
      tags: ['Workspaces'],
      description: 'Returns the requested workspace.',
      summary: 'Get a workspace',
      responses: {
        '200': {
          description: 'The workspace.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WorkspaceSchema)) },
          },
        },
        '404': {
          description: 'If no workspace exists for the specified name or UUID.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/codesearch',
    describeRoute({
      tags: ['Workspaces'],
      description:
        'Search code across repositories in a workspace.\n\nResults are limited to the repositories that the calling user can\naccess.\n\n#### Supported authentication\n\nThe endpoint requires a credential that identifies the calling user.\nThe following authentication modes are accepted:\n\n- Browser session cookie (Bitbucket web UI)\n- Atlassian API token (Basic auth using your email and a scoped API\n  token that includes both `repository:read` and `workspace:read`)\n- OAuth 2.0 via Forge or an Atlassian app (3LO or 2LO, with both\n  `repository:read` and `workspace:read` granted to the app)\n- Bitbucket repository, project, or workspace access tokens\n\nAuthentication modes that **do not** identify the user, including\nAtlassian Connect JWT, legacy Bitbucket OAuth not migrated to\nidentity, app passwords, and API keys, are rejected with a `403`.\n\n#### Request body\n\nRequires `Content-Type: application/json`. Anything else returns `415`.\n\n`query.search_term` is required. These fields are accepted:\n\n- `query.search_term`: non-blank, at most 1024 characters\n- `query.filters`\n- `config.max_results`: a JSON integer (a string or float is rejected),\n  1 to 100, default 50\n- `config.search_mode`: `LEXICAL` or omitted\n- `request_id` and `pagination.next_cursor`: see "Pagination"\n\nAny other field is ignored.\n\n```json\n{\n  "query": {\n    "search_term": "logr",\n    "filters": { "attribute": "language", "eq": "go" }\n  },\n  "config": {\n    "max_results": 10\n  }\n}\n```\n\n#### Search mode\n\nThis endpoint performs lexical code search only. `config.search_mode`\nis fixed to `LEXICAL` server-side, so callers may omit the field or\nset it explicitly to `LEXICAL`. Any other value returns a `400`.\n\n#### Filters\n\nUse `query.filters` to narrow a search. For example, to search for\n`logr` only in Go files whose path matches `cmd/*/main.go`:\n\n```json\n{\n  "query": {\n    "search_term": "logr",\n    "filters": {\n      "and": [\n        { "attribute": "language", "eq": "go" },\n        { "attribute": "path", "wildcard": "cmd/*/main.go" }\n      ]\n    }\n  }\n}\n```\n\nA filter names an `attribute` and exactly one operator:\n\n* `eq` matches a value, and works with every attribute. Values are\n  not case-sensitive.\n* `wildcard` matches a pattern, and works only with `path` and\n  `repository`. In a pattern, `*` matches any run of characters and `?`\n  matches one character. A pattern must match the whole value. On\n  `repository` it ignores case, and on `path` it is case-sensitive.\n\nSetting both `eq` and `wildcard` on one filter returns `400`.\n\nThese attributes are supported:\n\n* `repository`: a repository slug, such as `my-repo`. Use a wildcard\n  such as `my-*` to match every slug that starts with `my-`.\n* `path`: with `eq`, a value such as `src/main` matches any path that\n  contains those folder or file names in that order, such as\n  `app/src/main/App.java`. Each name must match in full. With\n  `wildcard`, the pattern must match the whole file path, such as\n  `*/main.go`.\n* `language`: a language name, such as `go`, `python`, or\n  `javascript`. To filter by file extension, use `extension`.\n* `extension`: a file extension without the dot, such as `go` or `py`.\n* `project`: a project key or name.\n* `scm`: the source control host of the repository.\n* `branches`: searches run on the default branch only. Set `branches`\n  to `"true"` to search all indexed branches.\n* `forks`: by default, results include repositories that are forks. Set\n  `forks` to `"true"` to get results from forks only, or to `"false"` to\n  get results from repositories that are not forks.\n\n`branches` only accepts the value `"true"`. `branches` and `forks` only\nwork when they are the whole of `query.filters`. You cannot combine\nthem with other filters.\n\nCombine filters with `and`, `or`, and `not`. Filters can nest up to 5\nlevels deep, and the workspace filter this endpoint adds uses one of\nthem. That leaves 3 levels of `and`, `or`, or `not` around a filter.\nDeeper filters return `400`. This filter uses all 3 levels:\n\n```json\n{\n  "and": [\n    { "or": [\n      { "not": { "attribute": "language", "eq": "python" } }\n    ] },\n    { "attribute": "extension", "eq": "go" }\n  ]\n}\n```\n\n#### Workspace scoping\n\nThe endpoint always applies a `namespace = <workspace_slug>` filter\nand passes the workspace\'s wrapped UUID as `scope.workspace_ids`.\nCallers must **not** include a `namespace` filter in `query.filters`\n(anywhere in the tree, including nested AND/OR/NOT). Doing so returns\n`400`. A `scope.workspace_ids` value in the request body is ignored.\nThe workspace in the URL always sets the scope.\n\n#### Pagination\n\nPagination uses a cursor. To page beyond the first result set, include\nthe `id` from the previous response as `request_id`, and the previous\nresponse\'s `pagination.next_cursor` as `pagination.next_cursor`.\n`request_id` is required whenever `pagination` is sent. Repeat\nuntil `pagination.has_more` is `false`.\n\nOn every page, `query.search_term` and `query.filters` must be the\nsame as on the first page, including the order of items inside\n`and`/`or`. A different value returns `400`. `config.max_results` may\nchange between pages.\n\n```json\n{\n  "query": { "search_term": "logr" },\n  "config": { "max_results": 10 },\n  "request_id": "550e8400-e29b-41d4-a716-446655440000",\n  "pagination": { "next_cursor": "eyJlbnRyaWVzIjpbeyJsZXhpY2FsS2V5Ijoi..." }\n}\n```\n\n#### Response\n\nYou can rely on these fields:\n\n- `id`, `pagination.next_cursor`, `pagination.has_more`\n- `repositories[]`: `url`, `host`, `ns`, `name`\n- `matched_files[]`: `path`, `name`, `language`, `url`, `repositoryId`,\n  `version` (the commit hash), `branch_or_tag_name`, `is_default_branch`\n- `matched_files[].matched_chunks[]`: `source_code`, `line_range`,\n  `matched_line_numbers`, `matched_ranges`\n- `metadata.total_count`: an approximate size, meaningful on page 1 only\n\n`branch_or_tag_name` and `is_default_branch` are left out when not\nknown, and `language` can be `null`.\n\nLine numbers start at 1, and `line_range.end` is the last line of the\nchunk. Each `matched_ranges` entry is `[line, start_column,\nend_column]`, where `line` is the line number in the file, the columns\nstart at 0, and `end_column` is exclusive.\n\n`matched_line_numbers` and `matched_ranges` mark where a search term\nappears as a whole word in the chunk. They can be empty even when the\nchunk matched.\n\nOther fields can change or be removed without notice, so ignore any\nfield not listed here. Treat ids and `pagination.next_cursor` as opaque.\n\nErrors from this endpoint, including errors from the search backend, use\nthe standard Bitbucket error envelope:\n`{"type": "error", "error": {"message": ..., "code": ...}}`.\nA backend error keeps its status code, except that a backend 5xx is\nreturned as `502 Bad Gateway`. The backend\'s own error code, when there\nis one, is in `error.detail.upstream_code`. A `429` includes the\nbackend\'s `Retry-After` header when the backend sends one.',
      summary: 'Search code in a workspace',
      responses: {
        '200': {
          description:
            'Search completed successfully. See the Response section for the fields you can rely on.',
        },
        '400': {
          description:
            'If the search request was invalid due to one of the following reasons:\n\n* a missing or malformed `query.search_term`, `config`, or `pagination`.\n\n* a `config.max_results` or `config.search_mode` value that is not allowed.\n\n* an unsupported filter, a filter nested too deeply, or a `namespace` filter (the namespace is set implicitly by the workspace in the URL).\n\n* a pagination cursor used with a different `query.search_term` or `query.filters`.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'The request is not authenticated.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'The caller is not a member of the workspace (non-members get `403`, as on other workspace endpoints), the authentication mode used to make the request is not supported (see description), or the credential is missing a required scope.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The workspace does not exist or the feature is not enabled.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '415': {
          description: '`Content-Type` was not `application/json`.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': {
          description: 'Too many requests, try again later.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '502': {
          description: 'The search backend returned a server error or an invalid response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks',
    describeRoute({
      operationId: 'list_workspace_hooks',
      summary: 'List webhooks for a workspace',
      description: 'Returns a paginated list of webhooks installed on this workspace.',
      tags: ['Workspaces', 'Webhooks'],
      responses: {
        '200': {
          description: 'The paginated list of installed webhooks.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWebhookSubscriptionsSchema)),
            },
          },
        },
        '403': {
          description: 'If the authenticated user is not an owner on the specified workspace.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the webhook or workspace does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/hooks',
    describeRoute({
      operationId: 'create_workspace_hook',
      summary: 'Create a webhook for a workspace',
      description:
        'Creates a new webhook on the specified workspace.\n\nWorkspace webhooks are fired for events from all repositories\ncontained by that workspace.\n\nExample:\n```\n$ curl -X POST -u credentials -H \'Content-Type: application/json\'\n  https://api.bitbucket.org/2.0/workspaces/my-workspace/hooks\n  -d \'\n    {\n      "description": "Webhook Description",\n      "url": "https://example.com/",\n      "active": true,\n      "secret": "this is a really bad secret",\n      "events": [\n        "repo:push",\n        "issue:created",\n        "issue:updated"\n      ]\n    }\'\n```\n\nWhen the `secret` is provided it will be used as the key to\ngenerate a HMAC digest value sent in the `X-Hub-Signature` header\nat delivery time. Passing a `null` or empty `secret` or not\npassing a `secret` will leave the webhook\'s secret unset.\nBitbucket only generates the `X-Hub-Signature` when the webhook\'s\nsecret is set.\n\nThis call requires the webhook scope, as well as any scope\nthat applies to the events that the webhook subscribes to. In the\nexample above that means: `webhook`, `repository` and `issue`.\n\nThe `url` must properly resolve and cannot be an internal,\nnon-routed address.\n\nOnly workspace owners can install webhooks on workspaces.\n',
      tags: ['Workspaces', 'Webhooks'],
      responses: {
        '201': {
          description: 'The webhook subscription object.',
          headers: {
            Location: {
              description: 'The URL of new newly created webhook.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have permission to install\nwebhooks on the specified workspace.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the webhook or workspace does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/hooks/:uid',
    describeRoute({
      operationId: 'get_workspace_hook',
      summary: 'Get a webhook for a workspace',
      description:
        'Returns the webhook with the specified id installed on the\nspecified workspace.\n',
      tags: ['Workspaces', 'Webhooks'],
      responses: {
        '200': {
          description: 'The webhook subscription object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
        },
        '404': {
          description: 'If the webhook or workspace does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, uid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/hooks/:uid',
    describeRoute({
      operationId: 'update_workspace_hook',
      summary: 'Update a webhook for a workspace',
      description:
        "Updates the specified webhook subscription.\n\nThe following properties can be mutated:\n\n* `description`\n* `url`\n* `secret`\n* `active`\n* `events`\n\nThe hook's secret is used as a key to generate the HMAC hex digest\nsent in the X-Hub-Signature header at delivery time.\nThis signature is only generated when the hook has a secret.\n\nSet the hook's secret by passing the new value in the secret field\n. Passing a null value in the secret field will remove the secret\nfrom the hook. The hook's secret can be left unchanged by not\npassing the secret field in the request.\n",
      tags: ['Workspaces', 'Webhooks'],
      responses: {
        '200': {
          description: 'The webhook subscription object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookSubscriptionSchema)),
            },
          },
        },
        '403': {
          description:
            'If the authenticated user does not have permission to update\nthe webhook.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the webhook or workspace does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, uid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/hooks/:uid',
    describeRoute({
      operationId: 'delete_workspace_hook',
      summary: 'Delete a webhook for a workspace',
      description: 'Deletes the specified webhook subscription from the given\nworkspace.\n',
      tags: ['Workspaces', 'Webhooks'],
      responses: {
        '204': { description: 'When the webhook was deleted successfully' },
        '403': {
          description:
            'If the authenticated user does not have permission to update\nthe webhook.\n',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the webhook or workspace does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, uid: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members',
    describeRoute({
      tags: ['Workspaces'],
      description:
        'Returns all members of the requested workspace.\n\nThis endpoint additionally supports [filtering](/cloud/bitbucket/rest/intro/#filtering) by\nemail address, if called by a workspace administrator, integration or workspace access\ntoken. This is done by adding the following query string parameter:\n\n* `q=user.email IN ("user1@org.com","user2@org.com")`\n\nWhen filtering by email, you can query up to 90 addresses at a time.\nNote that the query parameter values need to be URL escaped, so the final query string\nshould be:\n\n* `q=user.email%20IN%20(%22user1@org.com%22,%22user2@org.com%22)`\n\nEmail addresses that you filter by (and only these email addresses) can be included in the\nresponse using the `fields` query parameter:\n\n* `&fields=+values.user.email` - add the `email` field to the default `user` response object\n* `&fields=values.user.email,values.user.account_id` - only return user email addresses and\naccount IDs\n\nOnce again, all query parameter values must be URL escaped.',
      summary: 'List users in a workspace',
      responses: {
        '200': {
          description: 'The list of users that are part of a workspace.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWorkspaceMembershipsSchema)),
            },
          },
        },
        '400': {
          description: 'When more than 90 emails were provided when querying by email.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/members/:member',
    describeRoute({
      tags: ['Workspaces'],
      description:
        'Returns the workspace membership, which includes\na `User` object for the member and a `Workspace` object\nfor the requested workspace.',
      summary: 'Get user membership for a workspace',
      responses: {
        '200': {
          description: 'The user that is part of a workspace.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkspaceMembershipSchema)),
            },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            'A workspace cannot be found, or a user cannot be found, or the user is not a a member of the workspace.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Workspaces'],
      description:
        'Returns the list of members in a workspace\nand their permission levels.\nPermission can be:\n* `owner`\n* `collaborator`\n* `member`\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**\n\n**When you move your administration from Bitbucket Cloud to admin.atlassian.com, the following fields on\n`workspace_membership` will no longer be present: `last_accessed` and `added_on`. See the\n[deprecation announcement](/cloud/bitbucket/announcement-breaking-change-workspace-membership/).**\n\nResults may be further [filtered](/cloud/bitbucket/rest/intro/#filtering) by\npermission by adding the following query string parameters:\n\n* `q=permission="owner"`',
      summary: 'List user permissions in a workspace',
      responses: {
        '200': {
          description:
            'The list of users that are part of a workspace, along with their permission.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedWorkspaceMembershipsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        permission: 'owner',
                        type: 'workspace_membership',
                        user: {
                          type: 'user',
                          uuid: '{470c176d-3574-44ea-bb41-89e8638bcca4}',
                          display_name: 'Erik van Zijst',
                        },
                        workspace: {
                          type: 'workspace',
                          uuid: '{a15fb181-db1f-48f7-b41f-e1eff06929d6}',
                          slug: 'bbworkspace1',
                          name: 'Atlassian Bitbucket',
                        },
                      },
                      {
                        permission: 'member',
                        type: 'workspace_membership',
                        user: {
                          type: 'user',
                          nickname: 'seanaty',
                          display_name: 'Sean Conaty',
                          uuid: '{504c3b62-8120-4f0c-a7bc-87800b9d6f70}',
                        },
                        workspace: {
                          type: 'workspace',
                          uuid: '{a15fb181-db1f-48f7-b41f-e1eff06929d6}',
                          slug: 'bbworkspace1',
                          name: 'Atlassian Bitbucket',
                        },
                      },
                    ],
                    page: 1,
                    size: 2,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Workspaces'],
      description:
        'Returns an object for each repository permission for all of a\nworkspace\'s repositories.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the team may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby repository, user, or permission by adding the following query string\nparameters:\n\n* `q=repository.name="geordi"` or `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      summary: 'List all repository permissions for a workspace',
      responses: {
        '200': {
          description: "List of workspace's repository permissions.",
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRepositoryPermissionsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        type: 'repository_permission',
                        user: {
                          type: 'user',
                          display_name: 'Erik van Zijst',
                          uuid: '{d301aafa-d676-4ee0-88be-962be7417567}',
                        },
                        repository: {
                          type: 'repository',
                          name: 'geordi',
                          full_name: 'atlassian_tutorial/geordi',
                          uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                        },
                        permission: 'admin',
                      },
                      {
                        type: 'repository_permission',
                        user: {
                          type: 'user',
                          display_name: 'Sean Conaty',
                          uuid: '{504c3b62-8120-4f0c-a7bc-87800b9d6f70}',
                        },
                        repository: {
                          type: 'repository',
                          name: 'geordi',
                          full_name: 'atlassian_tutorial/geordi',
                          uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                        },
                        permission: 'write',
                      },
                      {
                        type: 'repository_permission',
                        user: {
                          type: 'user',
                          display_name: 'Jeff Zeng',
                          uuid: '{47f92a9a-c3a3-4d0b-bc4e-782a969c5c72}',
                        },
                        repository: {
                          type: 'repository',
                          name: 'whee',
                          full_name: 'atlassian_tutorial/whee',
                          uuid: '{30ba25e9-51ff-4555-8dd0-fc7ee2fa0895}',
                        },
                        permission: 'admin',
                      },
                    ],
                    page: 1,
                    size: 3,
                  },
                },
              },
            },
          },
        },
        '403': {
          description: "The requesting user isn't an admin of the workspace.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Workspaces'],
      description:
        'Returns an object for the repository permission of each user in the\nrequested repository.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the repository may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby user, or permission by adding the following query string parameters:\n\n* `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
      summary: 'List a repository permissions for a workspace',
      responses: {
        '200': {
          description: 'The repository permission for all users in this repository.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedRepositoryPermissionsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        type: 'repository_permission',
                        user: {
                          type: 'user',
                          display_name: 'Erik van Zijst',
                          uuid: '{d301aafa-d676-4ee0-88be-962be7417567}',
                        },
                        repository: {
                          type: 'repository',
                          name: 'geordi',
                          full_name: 'atlassian_tutorial/geordi',
                          uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                        },
                        permission: 'admin',
                      },
                      {
                        type: 'repository_permission',
                        user: {
                          type: 'user',
                          display_name: 'Sean Conaty',
                          uuid: '{504c3b62-8120-4f0c-a7bc-87800b9d6f70}',
                        },
                        repository: {
                          type: 'repository',
                          name: 'geordi',
                          full_name: 'atlassian_tutorial/geordi',
                          uuid: '{85d08b4e-571d-44e9-a507-fa476535aa98}',
                        },
                        permission: 'write',
                      },
                    ],
                    page: 1,
                    size: 2,
                  },
                },
              },
            },
          },
        },
        '403': {
          description: "The requesting user isn't an admin of the repository.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Pipelines'],
      summary: 'Get OpenID configuration for OIDC in Pipelines',
      description:
        'This is part of OpenID Connect for Pipelines, see https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/',
      operationId: 'getOIDCConfiguration',
      responses: {
        '200': { description: 'The OpenID configuration' },
        '404': {
          description: 'The workspace was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/identity/oidc/keys.json',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get keys for OIDC in Pipelines',
      description:
        'This is part of OpenID Connect for Pipelines, see https://support.atlassian.com/bitbucket-cloud/docs/integrate-pipelines-with-resource-servers-using-oidc/',
      operationId: 'getOIDCKeys',
      responses: {
        '200': { description: 'The keys in JSON web key format' },
        '404': {
          description: 'The workspace was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/runners',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get workspace runners',
      description: 'Retrieve workspace runners.',
      operationId: 'getWorkspaceRunners',
      responses: {
        '200': {
          description: 'The workspace runners.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineRunnersSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['runner'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/runners',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Create workspace runner',
      description: 'Create workspace runner.',
      operationId: 'createWorkspaceRunner',
      responses: {
        '200': {
          description: 'The workspace runner.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineRunnerSchema)),
            },
          },
        },
        '400': {
          description: 'The request body contained invalid properties or runner limit exceeded.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'The workspace runner with the provided UUID already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get workspace runner',
      description: 'Get workspace runner by uuid.',
      operationId: 'getWorkspaceRunner',
      responses: {
        '200': {
          description: 'The workspace runner.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineRunnerSchema)),
            },
          },
        },
        '404': {
          description: 'The workspace runner was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['runner'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, runner_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Update workspace runner',
      description: 'Update workspace runner.',
      operationId: 'updateWorkspaceRunner',
      responses: {
        '200': {
          description: 'The workspace runner.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineRunnerSchema)),
            },
          },
        },
        '404': {
          description: 'The workspace runner was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, runner_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/pipelines-config/runners/:runner_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Delete workspace runner',
      description: 'Delete workspace runner by uuid.',
      operationId: 'deleteWorkspaceRunner',
      responses: {
        '204': { description: 'The workspace runner was deleted.' },
        '404': {
          description: 'The workspace runner was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, runner_uuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'List variables for a workspace',
      description: 'Find workspace level variables.',
      operationId: 'getPipelineVariablesForWorkspace',
      responses: {
        '200': {
          description: 'The found workspace level variables.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPipelineVariablesSchema)),
            },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/pipelines-config/variables',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Create a variable for a workspace',
      description: 'Create a workspace level variable.',
      operationId: 'createPipelineVariableForWorkspace',
      responses: {
        '201': {
          description: 'The created variable.',
          headers: {
            Location: {
              description: 'The URL of the newly created pipeline variable.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The workspace does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description: 'A variable with the provided key already exists.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(PipelineVariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pipelines-config/variables/:variable_uuid',
    describeRoute({
      tags: ['Pipelines'],
      summary: 'Get variable for a workspace',
      description: 'Retrieve a workspace level variable.',
      operationId: 'getPipelineVariableForWorkspace',
      responses: {
        '200': {
          description: 'The variable.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The workspace or variable with the given UUID was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Pipelines'],
      summary: 'Update variable for a workspace',
      description: 'Update a workspace level variable.',
      operationId: 'updatePipelineVariableForWorkspace',
      responses: {
        '200': {
          description: 'The variable was updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PipelineVariableSchema)),
            },
          },
        },
        '404': {
          description: 'The workspace or the variable was not found.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Pipelines'],
      summary: 'Delete a variable for a workspace',
      description: 'Delete a workspace level variable.',
      operationId: 'deletePipelineVariableForWorkspace',
      responses: {
        '204': { description: 'The variable was deleted' },
        '404': {
          description: 'The workspace or the variable with the provided UUID does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Workspaces'],
      description: 'Returns the list of projects in this workspace.',
      summary: 'List projects in a workspace',
      responses: {
        '200': {
          description: 'The list of projects in this workspace.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedProjectsSchema)),
            },
          },
        },
        '404': {
          description: "A workspace doesn't exist at this location.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspace/projects',
    describeRoute({
      tags: ['Projects'],
      description:
        'Creates a new project.\n\nNote: Setting `enforced_signed_commits` requires the workspace to be on a\nPremium plan. Cannot be disabled while the setting is enforced at the\nworkspace level.\n\nNote that the avatar has to be embedded as either a data-url\nor a URL to an external image as shown in the examples below:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "data:image/gif;base64,R0lGODlhEAAQAMQAAORHHOVSKudfOulrSOp3WOyDZu6QdvCchPGolfO0o/..."\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/workspaces/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```\n\nor even:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "http://i.imgur.com/72tRx4w.gif"\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/workspaces/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```',
      summary: 'Create a project in a workspace',
      responses: {
        '201': {
          description: 'A new project has been created.',
          headers: {
            Location: {
              description: 'The location of the newly created project',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '400': {
          description: "The request body is invalid, or `enforced_signed_commits` can't be set.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'The user requesting to create a project does not have the necessary permissions.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: "A workspace doesn't exist at this location.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ProjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key',
    describeRoute({
      tags: ['Projects', 'Workspaces'],
      description: 'Returns the requested project.',
      summary: 'Get a project for a workspace',
      responses: {
        '200': {
          description: 'The project that is part of a workspace.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The requesting user isn't authorized to access the project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: "A project isn't hosted at this location.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Projects'],
      description:
        'Since this endpoint can be used to both update and to create a\nproject, the request body depends on the intent.\n\n#### Creation\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The `key` should not be specified in the body of request\n(since it is already present in the URL). The `name` is required,\neverything else is optional.\n\n#### Update\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The key is not required in the body (since it is already in\nthe URL). The key may be specified in the body, if the intent is\nto change the key itself. In such a scenario, the location of the\nproject is changed and is returned in the `Location` header of the\nresponse.\n\nNote: Changing the `enforced_signed_commits` setting requires the workspace\nto be on a Premium plan. Cannot be disabled while the setting is enforced\nat the workspace level.',
      summary: 'Update a project for a workspace',
      responses: {
        '200': {
          description: 'The existing project is has been updated.',
          headers: {
            Location: {
              description:
                'The location of the project. This header is only provided\nwhen the project key is updated.',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '201': {
          description: 'A new project has been created.',
          headers: {
            Location: {
              description: 'The location of the newly created project',
              schema: { type: 'string' },
            },
          },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
        '400': {
          description:
            "The request body is invalid, or `enforced_signed_commits` can't be changed.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The requesting user isn't authorized to update or create the project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "A workspace doesn't exist at the location. Note that the project's absence from this location doesn't raise a 404, since a PUT at a non-existent location can be used to create a new project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Projects'],
      description:
        'Deletes this project. This is an irreversible operation.\n\nYou cannot delete a project that still contains repositories.\nTo delete the project, [delete](/cloud/bitbucket/rest/api-group-repositories/#api-repositories-workspace-repo-slug-delete)\nor transfer the repositories first.\n\nExample:\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/workspaces/bbworkspace1/projects/PROJ\n```',
      summary: 'Delete a project for a workspace',
      responses: {
        '204': { description: 'Successful deletion.' },
        '403': {
          description:
            "The requesting user isn't authorized to delete the project or the project isn't empty.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: "A project isn't hosted at this location.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Branching model'],
      description:
        "Return the branching model set at the project level. This view is\nread-only. The branching model settings can be changed using the\n[settings](#api-workspaces-workspace-projects-project-key-branching-model-settings-get)\nAPI.\n\nThe returned object:\n\n1. Always has a `development` property. `development.name` is\n   the user-specified branch that can be inherited by an individual repository's\n   branching model.\n2. Might have a `production` property. `production` will not\n   be present when `production` is disabled.\n   `production.name` is the user-specified branch that can be\n   inherited by an individual repository's branching model.\n3. Always has a `branch_types` array which contains all enabled branch\n   types.",
      summary: 'Get the branching model for a project',
      responses: {
        '200': {
          description: 'The branching model object',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectBranchingModelSchema)),
              examples: {
                response: {
                  value: {
                    development: { name: 'master', use_mainbranch: true },
                    production: { name: 'production', use_mainbranch: false },
                    branch_types: [
                      { kind: 'release', prefix: 'release/' },
                      { kind: 'hotfix', prefix: 'hotfix/' },
                      { kind: 'feature', prefix: 'feature/' },
                      { kind: 'bugfix', prefix: 'bugfix/' },
                    ],
                    type: 'project_branching_model',
                    links: { self: { href: 'https://api.bitbucket.org/.../branching-model' } },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have read access to the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the project does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Branching model'],
      description:
        'Return the branching model configuration for a project. The returned\nobject:\n\n1. Always has a `development` property for the development branch.\n2. Always a `production` property for the production branch. The\n   production branch can be disabled.\n3. The `branch_types` contains all the branch types.\n4. `default_branch_deletion` indicates whether branches will be\n    deleted by default on merge.\n\n\nThis is the raw configuration for the branching model. A client\nwishing to see the branching model with its actual current branches may find the\n[active model API](#api-workspaces-workspace-projects-project-key-branching-model-get)\nmore useful.',
      summary: 'Get the branching model config for a project',
      responses: {
        '200': {
          description: 'The branching model configuration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchingModelSettingsSchema)),
              examples: {
                response: {
                  value: {
                    development: { name: 'null', use_mainbranch: true },
                    production: { name: 'production', use_mainbranch: false, enabled: false },
                    branch_types: [
                      { kind: 'release', enabled: true, prefix: 'release/' },
                      { kind: 'hotfix', enabled: true, prefix: 'hotfix/' },
                      { kind: 'feature', enabled: true, prefix: 'feature/' },
                      { kind: 'bugfix', enabled: false, prefix: 'bugfix/' },
                    ],
                    type: 'branching_model_settings',
                    links: {
                      self: { href: 'https://api.bitbucket.org/.../branching-model/settings' },
                    },
                    default_branch_deletion: 'false',
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the project does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Branching model'],
      description:
        "Update the branching model configuration for a project.\n\nThe `development` branch can be configured to a specific branch or to\ntrack the main branch. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`development` property will leave the development branch unchanged.\n\nThe `production` branch can be a specific branch, the main\nbranch or disabled. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. The `enabled` property can be used to enable (`true`)\nor disable (`false`) it. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`production` property will leave the production branch unchanged.\n\nThe `branch_types` property contains the branch types to be updated.\nOnly the branch types passed will be updated. All updates will be\nrejected if it would leave the branching model in an invalid state.\nFor branch types this means that:\n\n1. The prefixes for all enabled branch types are valid. For example,\n   it is not possible to use '*' inside a Git prefix.\n2. A prefix of an enabled branch type must not be a prefix of another\n   enabled branch type. This is to ensure that a branch can be easily\n   classified by its prefix unambiguously.\n\nIt is possible to store an invalid prefix if that branch type would be\nleft disabled. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. Each branch type must\nhave a `kind` property to identify it.\n\nThe `default_branch_deletion` property is a string. The value of `true`\nindicates to delete branches by default. The value of `false` indicates\nthat branches will not be deleted by default. A request without a\n`default_branch_deletion` property will leave it unchanged. Other values\nwould be ignored.",
      summary: 'Update the branching model config for a project',
      responses: {
        '200': {
          description: 'The updated branching model configuration',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BranchingModelSettingsSchema)),
              examples: {
                response: {
                  value: {
                    development: { use_mainbranch: true },
                    production: { enabled: true, use_mainbranch: false, name: 'production' },
                    branch_types: [
                      { kind: 'bugfix', enabled: true, prefix: 'bugfix/' },
                      { kind: 'feature', enabled: true, prefix: 'feature/' },
                      { kind: 'hotfix', prefix: 'hotfix/' },
                      { kind: 'release', enabled: false },
                    ],
                    default_branch_deletion: 'false',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'If the request contains an invalid branching model configuration',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: 'If the request was not authenticated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the project does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Projects'],
      description:
        'Return a list of all default reviewers for a project. This is a list of users that will be added as default\nreviewers to pull requests for any repository within the project.',
      summary: 'List the default reviewers in a project',
      responses: {
        '200': {
          description: 'The list of project default reviewers',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedDefaultReviewerAndTypeSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        user: {
                          display_name: 'Davis Lee',
                          uuid: '{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}',
                        },
                        reviewer_type: 'project',
                        type: 'default_reviewer',
                      },
                      {
                        user: {
                          display_name: 'Jorge Rodriguez',
                          uuid: '{1aa43376-260d-4a0b-9660-f62672b9655d}',
                        },
                        reviewer_type: 'project',
                        type: 'default_reviewer',
                      },
                    ],
                    page: 1,
                    size: 2,
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the workspace or project does not exist at this location',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Projects'],
      description: 'Returns the specified default reviewer.',
      summary: 'Get a default reviewer',
      responses: {
        '200': {
          description: 'The specified user that is a default reviewer',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              examples: {
                response: {
                  value: {
                    display_name: 'Davis Lee',
                    type: 'user',
                    uuid: '{f0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6}',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'If the specified user is not a default reviewer for the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified user, project, or workspace does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Projects'],
      description:
        "Adds the specified user to the project's list of default reviewers. The method is\nidempotent. Accepts an optional body containing the `uuid` of the user to be added.",
      summary: 'Add the specific user as a default reviewer for the project',
      responses: {
        '200': {
          description: 'The specified user was added as a project default reviewer',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserSchema)),
              examples: {
                response: {
                  value: {
                    display_name: 'Yaniv Sagy',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/users/%7Bdd5db7f2-6389-458d-a62a-716773910b7a%7D',
                      },
                      avatar: { href: 'https://secure.gravatar.com/avatar/YS-2.png' },
                      html: {
                        href: 'https://api.bitbucket.org/%7Bdd5db7f2-6389-458d-a62a-716773910b7a%7D/',
                      },
                    },
                    type: 'user',
                    uuid: '{dd5db7f2-6389-458d-a62a-716773910b7a}',
                    account_id: '712020:4efe52fa-b4b4-475b-9eb0-c0a23b7eb194',
                    nickname: 'Yaniv Sagy',
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'If the specified user cannot be added as a default reviewer for the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified user, project, or workspace does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Projects'],
      description:
        'Removes a default reviewer from the project.\n\nExample:\n```\n$ curl https://api.bitbucket.org/2.0/.../default-reviewers/%7Bf0e0e8e9-66c1-4b85-a784-44a9eb9ef1a6%7D\n\nHTTP/1.1 204\n```',
      summary: "Remove the specific user from the project's default reviewers",
      responses: {
        '204': {
          description: 'The specified user was removed from the list of project default reviewers',
        },
        '400': {
          description: 'If the specified user is not a default reviewer for the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'If the authenticated user does not have admin access to the project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified user, project, or workspace does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Deployments'],
      description: 'Returns all deploy keys belonging to a project.',
      summary: 'List project deploy keys',
      responses: {
        '200': {
          description: 'Deploy keys matching the project',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedProjectDeployKeysSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        comment: 'thakseth@C02W454JHTD8',
                        last_used: null,
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234',
                          },
                        },
                        label: 'test',
                        project: {
                          links: {
                            self: {
                              href: 'https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT',
                            },
                          },
                          type: 'project',
                          name: 'cooperative standard',
                          key: 'TEST_PROJECT',
                          uuid: '{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}',
                        },
                        created_on: '2021-07-28T21:20:19.491721+00:00',
                        key: 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDX5yfMOEw6HG9jKTYTisbmDTJ4MCUTSVGr5e4OWvY3UuI2A6F8SdzQqa2f5BABA/4g5Sk5awJrYHlNu3EzV1V2I44tR3A4fnZAG71ZKyDPi1wvdO7UYmFgxV/Vd18H9QZFFjICGDM7W0PT2mI0kON/jN3qNWi+GiB/xgaeQKSqynysdysDp8lnnI/8Sh3ikURP9UP83ShRCpAXszOUNaa+UUlcYQYBDLIGowsg51c4PCkC3DNhAMxppkNRKoSOWwyl+oRVXHSDylkiJSBHW3HH4Q6WHieD54kGrjbhWBKdnnxKX7QAAZBDseY+t01N36m6/ljvXSUEcBWtHxBYye0r',
                        type: 'project_deploy_key',
                        id: 1234,
                      },
                    ],
                    page: 1,
                    size: 1,
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'If the specified workspace or project is not accessible to the current user',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified workspace or project does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Deployments'],
      description:
        'Create a new deploy key in a project.\n\nExample:\n```\n$ curl -X POST \\\n-H "Authorization <auth header>" \\\n-H "Content-type: application/json" \\\nhttps://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/ -d \\\n\'{\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5 mleu@C02W454JHTD8",\n    "label": "mydeploykey"\n}\'\n```',
      summary: 'Create a project deploy key',
      responses: {
        '200': {
          description: 'The project deploy key that was created',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectDeployKeySchema)),
              examples: {
                response: {
                  value: {
                    comment: 'mleu@C02W454JHTD8',
                    last_used: null,
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/5/',
                      },
                    },
                    label: 'myprojectkey',
                    project: {
                      links: {
                        self: {
                          href: 'https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT',
                        },
                      },
                      type: 'project',
                      name: 'cooperative standard',
                      key: 'TEST_PROJECT',
                      uuid: '{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}',
                    },
                    created_on: '2021-08-10T05:28:00.570859+00:00',
                    key: 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5',
                    type: 'project_deploy_key',
                    id: 5,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Invalid deploy key inputs',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            'If the specified workspace or project is not accessible to the current user',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified workspace or project does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Deployments'],
      description: 'Returns the deploy key belonging to a specific key ID.',
      summary: 'Get a project deploy key',
      responses: {
        '200': {
          description: 'Project deploy key matching the key ID',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectDeployKeySchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        comment: 'thakseth@C02W454JHTD8',
                        last_used: null,
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/1234',
                          },
                        },
                        label: 'test',
                        project: {
                          links: {
                            self: {
                              href: 'https://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT',
                            },
                          },
                          type: 'project',
                          name: 'cooperative standard',
                          key: 'TEST_PROJECT',
                          uuid: '{3b3e510b-7f2b-414d-a2b7-76c4e405c1c0}',
                        },
                        created_on: '2021-07-28T21:20:19.491721+00:00',
                        key: 'ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDX5yfMOEw6HG9jKTYTisbmDTJ4MCUTSVGr5e4OWvY3UuI2A6F8SdzQqa2f5BABA/4g5Sk5awJrYHlNu3EzV1V2I44tR3A4fnZAG71ZKyDPi1wvdO7UYmFgxV/Vd18H9QZFFjICGDM7W0PT2mI0kON/jN3qNWi+GiB/xgaeQKSqynysdysDp8lnnI/8Sh3ikURP9UP83ShRCpAXszOUNaa+UUlcYQYBDLIGowsg51c4PCkC3DNhAMxppkNRKoSOWwyl+oRVXHSDylkiJSBHW3HH4Q6WHieD54kGrjbhWBKdnnxKX7QAAZBDseY+t01N36m6/ljvXSUEcBWtHxBYye0r',
                        type: 'project_deploy_key',
                        id: 1234,
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '403': {
          description:
            'If the specified workspace or project is not accessible to the current user',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified workspace or project does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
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
      tags: ['Deployments'],
      description: 'This deletes a deploy key from a project.',
      summary: 'Delete a deploy key from a project',
      responses: {
        '204': { description: 'The project deploy key has been deleted' },
        '403': {
          description:
            'If the current user does not have permission to delete a key for the specified project',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'If the specified workspace, project, or project deploy key does not exist',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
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
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups',
    describeRoute({
      tags: ['Projects'],
      description:
        'Returns a paginated list of explicit group permissions for the given project.\nThis endpoint does not support BBQL features.',
      summary: 'List explicit group permissions for a project',
      responses: {
        '200': {
          description: 'Paginated list of project group permissions',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedProjectGroupPermissionsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        type: 'project_group_permission',
                        group: { type: 'group', name: 'Administrators', slug: 'administrators' },
                        permission: 'admin',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/projects/PRJ/permissions-config/groups/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                          },
                        },
                      },
                      {
                        type: 'project_group_permission',
                        group: { type: 'group', name: 'Developers', slug: 'developers' },
                        permission: 'write',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/projects/PRJ/permissions-config/groups/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324c',
                          },
                        },
                      },
                    ],
                    page: 1,
                    size: 2,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The user doesn't have admin access to the project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or both of the workspace and project don't exist for the given identifiers or the requesting user is not authenticated",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    describeRoute({
      tags: ['Projects'],
      description:
        'Returns the group permission for a given group and project.\n\nOnly users with admin permission for the project may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `create-repo`\n* `write`\n* `read`\n* `none`',
      summary: 'Get an explicit group permission for a project',
      responses: {
        '200': {
          description: 'Project group permission',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectGroupPermissionSchema)),
              examples: {
                response: {
                  value: {
                    type: 'project_group_permission',
                    group: { type: 'group', name: 'Administrators', slug: 'administrators' },
                    permission: 'admin',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/projects/PRJ/permissions-config/groups/administrators',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The user doesn't have admin access to the project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or more of the workspace, project, and group doesn't exist                               for the given identifiers or the requesting user is not                               authenticated",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          project_key: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    describeRoute({
      tags: ['Projects'],
      description:
        'Updates the group permission, or grants a new permission if one does not already exist.\n\nOnly users with admin permission for the project may access this resource.\n\nDue to security concerns, the JWT and OAuth authentication methods are unsupported.\nThis is to ensure integrations and add-ons are not allowed to change permissions.\n\nPermissions can be:\n\n* `admin`\n* `create-repo`\n* `write`\n* `read`',
      summary: 'Update an explicit group permission for a project',
      responses: {
        '200': {
          description: 'Project group permission updated.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectGroupPermissionSchema)),
              examples: {
                response: {
                  value: {
                    type: 'project_group_permission',
                    group: { type: 'group', name: 'Administrators', slug: 'administrators' },
                    permission: 'write',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/projects/PRJ/permissions-config/groups/administrators',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'No permission value was provided or the value is invalid(not one of read, write, create-repo, or admin).',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '402': {
          description:
            "You have reached your plan's user limit and must upgrade before giving access to additional users.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "The requesting user isn't an admin of the project, or the authentication method was not via app password.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or more of the workspace, project, and group doesn't exist                               for the given identifiers or the requesting user is not                               authenticated",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          project_key: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    describeRoute({
      tags: ['Projects'],
      description:
        'Deletes the project group permission between the requested project and group, if one exists.\n\nOnly users with admin permission for the project may access this resource.',
      summary: 'Delete an explicit group permission for a project',
      responses: {
        '204': { description: 'The project group permission was deleted and no content returned.' },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "The requesting user isn't an admin of the project, or the authentication method was not via app password.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or more of the workspace, project, and group doesn't exist                               for the given identifiers or the requesting user is not                               authenticated",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_slug: Schema.String,
          project_key: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users',
    describeRoute({
      tags: ['Projects'],
      description:
        'Returns a paginated list of explicit user permissions for the given project.\nThis endpoint does not support BBQL features.',
      summary: 'List explicit user permissions for a project',
      responses: {
        '200': {
          description: 'Paginated list of explicit user permissions.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedProjectUserPermissionsSchema)),
              examples: {
                response: {
                  value: {
                    pagelen: 10,
                    values: [
                      {
                        type: 'project_user_permission',
                        user: {
                          type: 'user',
                          display_name: 'Colin Cameron',
                          uuid: '{d301aafa-d676-4ee0-88be-962be7417567}',
                          account_id: '557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                        },
                        permission: 'admin',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/projects/PRJ/permissions-config/users/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                          },
                        },
                      },
                      {
                        type: 'project_user_permission',
                        user: {
                          type: 'user',
                          display_name: 'Sean Conaty',
                          uuid: '{504c3b62-8120-4f0c-a7bc-87800b9d6f70}',
                          account_id: '557058:ba8948b2-49da-43a9-9e8b-e7249b8e324c',
                        },
                        permission: 'write',
                        links: {
                          self: {
                            href: 'https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/projects/PRJ/permissions-config/users/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324c',
                          },
                        },
                      },
                    ],
                    page: 1,
                    size: 2,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The user doesn't have admin access to the project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or both of the workspace and project don't exist for the given identifiers or the requesting user is not authenticated",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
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
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    describeRoute({
      tags: ['Projects'],
      description:
        'Returns the explicit user permission for a given user and project.\n\nOnly users with admin permission for the project may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `create-repo`\n* `write`\n* `read`\n* `none`',
      summary: 'Get an explicit user permission for a project',
      responses: {
        '200': {
          description: 'Explicit user permission for user and project',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectUserPermissionSchema)),
              examples: {
                response: {
                  value: {
                    type: 'project_user_permission',
                    user: {
                      type: 'user',
                      display_name: 'Colin Cameron',
                      uuid: '{d301aafa-d676-4ee0-88be-962be7417567}',
                      account_id: '557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                    },
                    permission: 'admin',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/projects/PRJ/permissions-config/users/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: "The requesting user isn't an admin of the project.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or more of the workspace, project, and selected user doesn't exist for the given identifiers or the requesting user is not authenticated",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_key: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    describeRoute({
      tags: ['Projects'],
      description:
        'Updates the explicit user permission for a given user and project. The selected\nuser must be a member of the workspace, and cannot be the workspace owner.\n\nOnly users with admin permission for the project may access this resource.\n\nDue to security concerns, the JWT and OAuth authentication methods are unsupported.\nThis is to ensure integrations and add-ons are not allowed to change permissions.\n\nPermissions can be:\n\n* `admin`\n* `create-repo`\n* `write`\n* `read`',
      summary: 'Update an explicit user permission for a project',
      responses: {
        '200': {
          description: 'Explicit user permission updated',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectUserPermissionSchema)),
              examples: {
                response: {
                  value: {
                    type: 'project_user_permission',
                    user: {
                      type: 'user',
                      display_name: 'Colin Cameron',
                      uuid: '{d301aafa-d676-4ee0-88be-962be7417567}',
                      account_id: '557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                    },
                    permission: 'write',
                    links: {
                      self: {
                        href: 'https://api.bitbucket.org/2.0/workspaces/atlassian_tutorial/projects/PRJ/permissions-config/users/557058:ba8948b2-49da-43a9-9e8b-e7249b8e324a',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description:
            'No permission value was provided or the value is invalid (not one of read, write, create-repo, or admin)',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '402': {
          description:
            "You have reached your plan's user limit and must upgrade before giving access to additional users.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "The requesting user isn't an admin of the project, or the authentication method was not via app password.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or more of the workspace, project, and selected user doesn't exist for the given identifiers or the requesting user is not authenticated",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_key: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    describeRoute({
      tags: ['Projects'],
      description:
        'Deletes the project user permission between the requested project and user, if one exists.\n\nOnly users with admin permission for the project may access this resource.\n\nDue to security concerns, the JWT and OAuth authentication methods are unsupported.\nThis is to ensure integrations and add-ons are not allowed to change permissions.',
      summary: 'Delete an explicit user permission for a project',
      responses: {
        '204': { description: 'The project user permission was deleted and no content returned.' },
        '401': {
          description: "The user couldn't be authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description:
            "The requesting user isn't an admin of the project, or the authentication method was not via app password.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description:
            "One or more of the workspace, project, and selected user doesn't exist for the given identifiers or the requesting user is not authenticated",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_key: Schema.String,
          selected_user_id: Schema.String,
          workspace: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/pullrequests/:selected_user',
    describeRoute({
      tags: ['Workspaces', 'Pullrequests'],
      description:
        'Returns all workspace pull requests authored by the specified user.\n\nBy default only open pull requests are returned. This can be controlled\nusing the `state` query parameter. To retrieve pull requests that are\nin one of multiple states, repeat the `state` parameter for each\nindividual state.\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.',
      summary: 'List workspace pull requests for a user',
      responses: {
        '200': {
          description: 'All pull requests authored by the specified user.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedPullrequestsSchema)),
            },
          },
        },
        '404': {
          description: 'If the specified user does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ selected_user: Schema.String, workspace: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.optionalKey(Schema.Literals(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspace/settings/gpg/public-key',
    describeRoute({
      tags: ['Workspaces'],
      description:
        'Returns the system public GPG key(s). In most cases a single key is returned.\nDuring a key rotation period, two keys may be returned.',
      summary: 'Get the workspace system GPG public key(s)',
      responses: {
        '200': { description: 'The system public GPG key(s).' },
        '401': {
          description: "The request wasn't authenticated.",
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '403': {
          description: 'The requesting user is not a workspace member.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'The workspace does not exist.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
