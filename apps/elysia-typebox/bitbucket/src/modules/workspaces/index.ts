import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountLinksSchema,
  AuthorSchema,
  BaseCommitSchema,
  BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
  BranchSchema,
  BranchingModelSettingsSchema,
  CommitSchema,
  CommitterSchema,
  DefaultReviewerAndTypeSchema,
  ErrorSchema,
  GroupSchema,
  LinkSchema,
  ObjectSchema,
  PaginatedDefaultReviewerAndTypeSchema,
  PaginatedPipelineRunnersSchema,
  PaginatedPipelineVariablesSchema,
  PaginatedProjectDeployKeysSchema,
  PaginatedProjectGroupPermissionsSchema,
  PaginatedProjectUserPermissionsSchema,
  PaginatedProjectsSchema,
  PaginatedPullrequestsSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWebhookSubscriptionsSchema,
  PaginatedWorkspaceMembershipsSchema,
  ParticipantSchema,
  PipelineRunnerSchema,
  PipelineRunnerOauthClientSchema,
  PipelineRunnerStateSchema,
  PipelineRunnerVersionSchema,
  PipelineVariableSchema,
  ProjectSchema,
  ProjectBranchingModelSchema,
  ProjectDeployKeySchema,
  ProjectGroupPermissionSchema,
  ProjectUserPermissionSchema,
  PullrequestSchema,
  PullrequestEndpointSchema,
  RefSchema,
  RepositorySchema,
  RepositoryPermissionSchema,
  TeamSchema,
  TeamLinksSchema,
  UserSchema,
  UserLinksSchema,
  WebhookSubscriptionSchema,
  WebhooksSubscriptionLinkSchema,
  WebhooksSubscriptionLinksSchema,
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
    BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema:
      BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchemaSchema,
    Branch: BranchSchema,
    BranchingModelSettings: BranchingModelSettingsSchema,
    Commit: CommitSchema,
    Committer: CommitterSchema,
    DefaultReviewerAndType: DefaultReviewerAndTypeSchema,
    Error: ErrorSchema,
    Group: GroupSchema,
    Link: LinkSchema,
    Object: ObjectSchema,
    PaginatedDefaultReviewerAndType: PaginatedDefaultReviewerAndTypeSchema,
    PaginatedPipelineRunners: PaginatedPipelineRunnersSchema,
    PaginatedPipelineVariables: PaginatedPipelineVariablesSchema,
    PaginatedProjectDeployKeys: PaginatedProjectDeployKeysSchema,
    PaginatedProjectGroupPermissions: PaginatedProjectGroupPermissionsSchema,
    PaginatedProjectUserPermissions: PaginatedProjectUserPermissionsSchema,
    PaginatedProjects: PaginatedProjectsSchema,
    PaginatedPullrequests: PaginatedPullrequestsSchema,
    PaginatedRepositoryPermissions: PaginatedRepositoryPermissionsSchema,
    PaginatedWebhookSubscriptions: PaginatedWebhookSubscriptionsSchema,
    PaginatedWorkspaceMemberships: PaginatedWorkspaceMembershipsSchema,
    Participant: ParticipantSchema,
    PipelineRunner: PipelineRunnerSchema,
    PipelineRunnerOauthClient: PipelineRunnerOauthClientSchema,
    PipelineRunnerState: PipelineRunnerStateSchema,
    PipelineRunnerVersion: PipelineRunnerVersionSchema,
    PipelineVariable: PipelineVariableSchema,
    Project: ProjectSchema,
    ProjectBranchingModel: ProjectBranchingModelSchema,
    ProjectDeployKey: ProjectDeployKeySchema,
    ProjectGroupPermission: ProjectGroupPermissionSchema,
    ProjectUserPermission: ProjectUserPermissionSchema,
    Pullrequest: PullrequestSchema,
    PullrequestEndpoint: PullrequestEndpointSchema,
    Ref: RefSchema,
    Repository: RepositorySchema,
    RepositoryPermission: RepositoryPermissionSchema,
    Team: TeamSchema,
    TeamLinks: TeamLinksSchema,
    User: UserSchema,
    UserLinks: UserLinksSchema,
    WebhookSubscription: WebhookSubscriptionSchema,
    WebhooksSubscriptionLink: WebhooksSubscriptionLinkSchema,
    WebhooksSubscriptionLinks: WebhooksSubscriptionLinksSchema,
    Workspace: WorkspaceSchema,
    WorkspaceMembership: WorkspaceMembershipSchema,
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
  .post('/workspaces/:workspace/codesearch', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.postWorkspacesByWorkspaceCodesearchParams,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      429: 'Error',
      502: 'Error',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Search code in a workspace',
      description:
        'Search code across repositories in a workspace.\n\nResults are limited to the repositories that the calling user can\naccess.\n\n#### Supported authentication\n\nThe endpoint requires a credential that identifies the calling user.\nThe following authentication modes are accepted:\n\n- Browser session cookie (Bitbucket web UI)\n- Atlassian API token (Basic auth using your email and a scoped API\n  token that includes both `repository:read` and `workspace:read`)\n- OAuth 2.0 via Forge or an Atlassian app (3LO or 2LO, with both\n  `repository:read` and `workspace:read` granted to the app)\n- Bitbucket repository, project, or workspace access tokens\n\nAuthentication modes that **do not** identify the user, including\nAtlassian Connect JWT, legacy Bitbucket OAuth not migrated to\nidentity, app passwords, and API keys, are rejected with a `403`.\n\n#### Request body\n\nRequires `Content-Type: application/json`. Anything else returns `415`.\n\n`query.search_term` is required. These fields are accepted:\n\n- `query.search_term`: non-blank, at most 1024 characters\n- `query.filters`\n- `config.max_results`: a JSON integer (a string or float is rejected),\n  1 to 100, default 50\n- `config.search_mode`: `LEXICAL` or omitted\n- `request_id` and `pagination.next_cursor`: see "Pagination"\n\nAny other field is ignored.\n\n```json\n{\n  "query": {\n    "search_term": "logr",\n    "filters": { "attribute": "language", "eq": "go" }\n  },\n  "config": {\n    "max_results": 10\n  }\n}\n```\n\n#### Search mode\n\nThis endpoint performs lexical code search only. `config.search_mode`\nis fixed to `LEXICAL` server-side, so callers may omit the field or\nset it explicitly to `LEXICAL`. Any other value returns a `400`.\n\n#### Filters\n\nUse `query.filters` to narrow a search. For example, to search for\n`logr` only in Go files whose path matches `cmd/*/main.go`:\n\n```json\n{\n  "query": {\n    "search_term": "logr",\n    "filters": {\n      "and": [\n        { "attribute": "language", "eq": "go" },\n        { "attribute": "path", "wildcard": "cmd/*/main.go" }\n      ]\n    }\n  }\n}\n```\n\nA filter names an `attribute` and exactly one operator:\n\n* `eq` matches a value, and works with every attribute. Values are\n  not case-sensitive.\n* `wildcard` matches a pattern, and works only with `path` and\n  `repository`. In a pattern, `*` matches any run of characters and `?`\n  matches one character. A pattern must match the whole value. On\n  `repository` it ignores case, and on `path` it is case-sensitive.\n\nSetting both `eq` and `wildcard` on one filter returns `400`.\n\nThese attributes are supported:\n\n* `repository`: a repository slug, such as `my-repo`. Use a wildcard\n  such as `my-*` to match every slug that starts with `my-`.\n* `path`: with `eq`, a value such as `src/main` matches any path that\n  contains those folder or file names in that order, such as\n  `app/src/main/App.java`. Each name must match in full. With\n  `wildcard`, the pattern must match the whole file path, such as\n  `*/main.go`.\n* `language`: a language name, such as `go`, `python`, or\n  `javascript`. To filter by file extension, use `extension`.\n* `extension`: a file extension without the dot, such as `go` or `py`.\n* `project`: a project key or name.\n* `scm`: the source control host of the repository.\n* `branches`: searches run on the default branch only. Set `branches`\n  to `"true"` to search all indexed branches.\n* `forks`: by default, results include repositories that are forks. Set\n  `forks` to `"true"` to get results from forks only, or to `"false"` to\n  get results from repositories that are not forks.\n\n`branches` only accepts the value `"true"`. `branches` and `forks` only\nwork when they are the whole of `query.filters`. You cannot combine\nthem with other filters.\n\nCombine filters with `and`, `or`, and `not`. Filters can nest up to 5\nlevels deep, and the workspace filter this endpoint adds uses one of\nthem. That leaves 3 levels of `and`, `or`, or `not` around a filter.\nDeeper filters return `400`. This filter uses all 3 levels:\n\n```json\n{\n  "and": [\n    { "or": [\n      { "not": { "attribute": "language", "eq": "python" } }\n    ] },\n    { "attribute": "extension", "eq": "go" }\n  ]\n}\n```\n\n#### Workspace scoping\n\nThe endpoint always applies a `namespace = <workspace_slug>` filter\nand passes the workspace\'s wrapped UUID as `scope.workspace_ids`.\nCallers must **not** include a `namespace` filter in `query.filters`\n(anywhere in the tree, including nested AND/OR/NOT). Doing so returns\n`400`. A `scope.workspace_ids` value in the request body is ignored.\nThe workspace in the URL always sets the scope.\n\n#### Pagination\n\nPagination uses a cursor. To page beyond the first result set, include\nthe `id` from the previous response as `request_id`, and the previous\nresponse\'s `pagination.next_cursor` as `pagination.next_cursor`.\n`request_id` is required whenever `pagination` is sent. Repeat\nuntil `pagination.has_more` is `false`.\n\nOn every page, `query.search_term` and `query.filters` must be the\nsame as on the first page, including the order of items inside\n`and`/`or`. A different value returns `400`. `config.max_results` may\nchange between pages.\n\n```json\n{\n  "query": { "search_term": "logr" },\n  "config": { "max_results": 10 },\n  "request_id": "550e8400-e29b-41d4-a716-446655440000",\n  "pagination": { "next_cursor": "eyJlbnRyaWVzIjpbeyJsZXhpY2FsS2V5Ijoi..." }\n}\n```\n\n#### Response\n\nYou can rely on these fields:\n\n- `id`, `pagination.next_cursor`, `pagination.has_more`\n- `repositories[]`: `url`, `host`, `ns`, `name`\n- `matched_files[]`: `path`, `name`, `language`, `url`, `repositoryId`,\n  `version` (the commit hash), `branch_or_tag_name`, `is_default_branch`\n- `matched_files[].matched_chunks[]`: `source_code`, `line_range`,\n  `matched_line_numbers`, `matched_ranges`\n- `metadata.total_count`: an approximate size, meaningful on page 1 only\n\n`branch_or_tag_name` and `is_default_branch` are left out when not\nknown, and `language` can be `null`.\n\nLine numbers start at 1, and `line_range.end` is the last line of the\nchunk. Each `matched_ranges` entry is `[line, start_column,\nend_column]`, where `line` is the line number in the file, the columns\nstart at 0, and `end_column` is exclusive.\n\n`matched_line_numbers` and `matched_ranges` mark where a search term\nappears as a whole word in the chunk. They can be empty even when the\nchunk matched.\n\nOther fields can change or be removed without notice, so ignore any\nfield not listed here. Treat ids and `pagination.next_cursor` as opaque.\n\nErrors from this endpoint, including errors from the search backend, use\nthe standard Bitbucket error envelope:\n`{"type": "error", "error": {"message": ..., "code": ...}}`.\nA backend error keeps its status code, except that a backend 5xx is\nreturned as `502 Bad Gateway`. The backend\'s own error code, when there\nis one, is in `error.detail.upstream_code`. A `429` includes the\nbackend\'s `Retry-After` header when the backend sends one.',
      operationId: 'postWorkspacesByWorkspaceCodesearch',
      security: [{ oauth2: ['repository'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/hooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.list_workspace_hooksParams,
    response: { 200: 'PaginatedWebhookSubscriptions', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'List webhooks for a workspace',
      description: 'Returns a paginated list of webhooks installed on this workspace.',
      operationId: 'list_workspace_hooks',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/workspaces/:workspace/hooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.create_workspace_hookParams,
    response: { 201: 'WebhookSubscription', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'Create a webhook for a workspace',
      description:
        'Creates a new webhook on the specified workspace.\n\nWorkspace webhooks are fired for events from all repositories\ncontained by that workspace.\n\nExample:\n```\n$ curl -X POST -u credentials -H \'Content-Type: application/json\'\n  https://api.bitbucket.org/2.0/workspaces/my-workspace/hooks\n  -d \'\n    {\n      "description": "Webhook Description",\n      "url": "https://example.com/",\n      "active": true,\n      "secret": "this is a really bad secret",\n      "events": [\n        "repo:push",\n        "issue:created",\n        "issue:updated"\n      ]\n    }\'\n```\n\nWhen the `secret` is provided it will be used as the key to\ngenerate a HMAC digest value sent in the `X-Hub-Signature` header\nat delivery time. Passing a `null` or empty `secret` or not\npassing a `secret` will leave the webhook\'s secret unset.\nBitbucket only generates the `X-Hub-Signature` when the webhook\'s\nsecret is set.\n\nThis call requires the webhook scope, as well as any scope\nthat applies to the events that the webhook subscribes to. In the\nexample above that means: `webhook`, `repository` and `issue`.\n\nThe `url` must properly resolve and cannot be an internal,\nnon-routed address.\n\nOnly workspace owners can install webhooks on workspaces.\n',
      operationId: 'create_workspace_hook',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/hooks/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.get_workspace_hookParams,
    response: { 200: 'WebhookSubscription', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'Get a webhook for a workspace',
      description:
        'Returns the webhook with the specified id installed on the\nspecified workspace.\n',
      operationId: 'get_workspace_hook',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put('/workspaces/:workspace/hooks/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.update_workspace_hookParams,
    response: { 200: 'WebhookSubscription', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'Update a webhook for a workspace',
      description:
        "Updates the specified webhook subscription.\n\nThe following properties can be mutated:\n\n* `description`\n* `url`\n* `secret`\n* `active`\n* `events`\n\nThe hook's secret is used as a key to generate the HMAC hex digest\nsent in the X-Hub-Signature header at delivery time.\nThis signature is only generated when the hook has a secret.\n\nSet the hook's secret by passing the new value in the secret field\n. Passing a null value in the secret field will remove the secret\nfrom the hook. The hook's secret can be left unchanged by not\npassing the secret field in the request.\n",
      operationId: 'update_workspace_hook',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/workspaces/:workspace/hooks/:uid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.delete_workspace_hookParams,
    response: { 204: t.Void(), 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Webhooks'],
      summary: 'Delete a webhook for a workspace',
      description: 'Deletes the specified webhook subscription from the given\nworkspace.\n',
      operationId: 'delete_workspace_hook',
      security: [{ oauth2: ['webhook'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/members', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceMembersParams,
    response: { 200: 'PaginatedWorkspaceMemberships', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'List users in a workspace',
      description:
        'Returns all members of the requested workspace.\n\nThis endpoint additionally supports [filtering](/cloud/bitbucket/rest/intro/#filtering) by\nemail address, if called by a workspace administrator, integration or workspace access\ntoken. This is done by adding the following query string parameter:\n\n* `q=user.email IN ("user1@org.com","user2@org.com")`\n\nWhen filtering by email, you can query up to 90 addresses at a time.\nNote that the query parameter values need to be URL escaped, so the final query string\nshould be:\n\n* `q=user.email%20IN%20(%22user1@org.com%22,%22user2@org.com%22)`\n\nEmail addresses that you filter by (and only these email addresses) can be included in the\nresponse using the `fields` query parameter:\n\n* `&fields=+values.user.email` - add the `email` field to the default `user` response object\n* `&fields=values.user.email,values.user.account_id` - only return user email addresses and\naccount IDs\n\nOnce again, all query parameter values must be URL escaped.',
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
        'Returns the list of members in a workspace\nand their permission levels.\nPermission can be:\n* `owner`\n* `collaborator`\n* `member`\n\n**The `collaborator` role is being removed from the Bitbucket Cloud API. For more information,\nsee the [deprecation announcement](/cloud/bitbucket/deprecation-notice-collaborator-role/).**\n\n**When you move your administration from Bitbucket Cloud to admin.atlassian.com, the following fields on\n`workspace_membership` will no longer be present: `last_accessed` and `added_on`. See the\n[deprecation announcement](/cloud/bitbucket/announcement-breaking-change-workspace-membership/).**\n\nResults may be further [filtered](/cloud/bitbucket/rest/intro/#filtering) by\npermission by adding the following query string parameters:\n\n* `q=permission="owner"`',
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
        'Returns an object for each repository permission for all of a\nworkspace\'s repositories.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the team may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby repository, user, or permission by adding the following query string\nparameters:\n\n* `q=repository.name="geordi"` or `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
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
        'Returns an object for the repository permission of each user in the\nrequested repository.\n\nPermissions returned are effective permissions: the highest level of\npermission the user has. This does not distinguish between direct and\nindirect (group) privileges.\n\nOnly users with admin permission for the repository may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `write`\n* `read`\n\nResults may be further [filtered or sorted](/cloud/bitbucket/rest/intro/#filtering)\nby user, or permission by adding the following query string parameters:\n\n* `q=permission>"read"`\n* `sort=user.display_name`\n\nNote that the query parameter values need to be URL escaped so that `=`\nwould become `%3D`.',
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
        security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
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
      security: [{ oauth2: [] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/pipelines-config/runners', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspaceRunnersParams,
    response: { 200: 'PaginatedPipelineRunners' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Get workspace runners',
      description: 'Retrieve workspace runners.',
      operationId: 'getWorkspaceRunners',
      security: [{ oauth2: ['runner'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .post('/workspaces/:workspace/pipelines-config/runners', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.createWorkspaceRunnerParams,
    response: { 200: 'PipelineRunner', 400: 'Error', 409: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Create workspace runner',
      description: 'Create workspace runner.',
      operationId: 'createWorkspaceRunner',
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/pipelines-config/runners/:runner_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspaceRunnerParams,
    response: { 200: 'PipelineRunner', 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Get workspace runner',
      description: 'Get workspace runner by uuid.',
      operationId: 'getWorkspaceRunner',
      security: [{ oauth2: ['runner'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .put('/workspaces/:workspace/pipelines-config/runners/:runner_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.updateWorkspaceRunnerParams,
    response: { 200: 'PipelineRunner', 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Update workspace runner',
      description: 'Update workspace runner.',
      operationId: 'updateWorkspaceRunner',
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .delete('/workspaces/:workspace/pipelines-config/runners/:runner_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.deleteWorkspaceRunnerParams,
    response: { 204: t.Void(), 404: 'Error' },
    detail: {
      tags: ['Pipelines'],
      summary: 'Delete workspace runner',
      description: 'Delete workspace runner by uuid.',
      operationId: 'deleteWorkspaceRunner',
      security: [{ oauth2: ['runner:write'] }, { basic: [] }, { api_key: [] }],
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
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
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
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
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
      security: [{ oauth2: ['pipeline'] }, { basic: [] }, { api_key: [] }],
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
        security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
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
      security: [{ oauth2: ['pipeline:variable'] }, { basic: [] }, { api_key: [] }],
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
    response: { 201: 'Project', 400: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects'],
      summary: 'Create a project in a workspace',
      description:
        'Creates a new project.\n\nNote: Setting `enforced_signed_commits` requires the workspace to be on a\nPremium plan. Cannot be disabled while the setting is enforced at the\nworkspace level.\n\nNote that the avatar has to be embedded as either a data-url\nor a URL to an external image as shown in the examples below:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "data:image/gif;base64,R0lGODlhEAAQAMQAAORHHOVSKudfOulrSOp3WOyDZu6QdvCchPGolfO0o/..."\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/workspaces/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```\n\nor even:\n\n```\n$ body=$(cat << EOF\n{\n    "name": "Mars Project",\n    "key": "MARS",\n    "description": "Software for colonizing mars.",\n    "links": {\n        "avatar": {\n            "href": "http://i.imgur.com/72tRx4w.gif"\n        }\n    },\n    "is_private": false\n}\nEOF\n)\n$ curl -H "Content-Type: application/json" \\\n       -X POST \\\n       -d "$body" \\\n       https://api.bitbucket.org/2.0/workspaces/teams-in-space/projects/ | jq .\n{\n  // Serialized project document\n}\n```',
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
    response: { 200: 'Project', 201: 'Project', 400: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Projects'],
      summary: 'Update a project for a workspace',
      description:
        'Since this endpoint can be used to both update and to create a\nproject, the request body depends on the intent.\n\n#### Creation\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The `key` should not be specified in the body of request\n(since it is already present in the URL). The `name` is required,\neverything else is optional.\n\n#### Update\n\nSee the POST documentation for the project collection for an\nexample of the request body.\n\nNote: The key is not required in the body (since it is already in\nthe URL). The key may be specified in the body, if the intent is\nto change the key itself. In such a scenario, the location of the\nproject is changed and is returned in the `Location` header of the\nresponse.\n\nNote: Changing the `enforced_signed_commits` setting requires the workspace\nto be on a Premium plan. Cannot be disabled while the setting is enforced\nat the workspace level.',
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
        'Deletes this project. This is an irreversible operation.\n\nYou cannot delete a project that still contains repositories.\nTo delete the project, [delete](/cloud/bitbucket/rest/api-group-repositories/#api-repositories-workspace-repo-slug-delete)\nor transfer the repositories first.\n\nExample:\n```\n$ curl -X DELETE https://api.bitbucket.org/2.0/workspaces/bbworkspace1/projects/PROJ\n```',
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
        "Return the branching model set at the project level. This view is\nread-only. The branching model settings can be changed using the\n[settings](#api-workspaces-workspace-projects-project-key-branching-model-settings-get)\nAPI.\n\nThe returned object:\n\n1. Always has a `development` property. `development.name` is\n   the user-specified branch that can be inherited by an individual repository's\n   branching model.\n2. Might have a `production` property. `production` will not\n   be present when `production` is disabled.\n   `production.name` is the user-specified branch that can be\n   inherited by an individual repository's branching model.\n3. Always has a `branch_types` array which contains all enabled branch\n   types.",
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
          'Return the branching model configuration for a project. The returned\nobject:\n\n1. Always has a `development` property for the development branch.\n2. Always a `production` property for the production branch. The\n   production branch can be disabled.\n3. The `branch_types` contains all the branch types.\n4. `default_branch_deletion` indicates whether branches will be\n    deleted by default on merge.\n\n\nThis is the raw configuration for the branching model. A client\nwishing to see the branching model with its actual current branches may find the\n[active model API](#api-workspaces-workspace-projects-project-key-branching-model-get)\nmore useful.',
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
          "Update the branching model configuration for a project.\n\nThe `development` branch can be configured to a specific branch or to\ntrack the main branch. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`development` property will leave the development branch unchanged.\n\nThe `production` branch can be a specific branch, the main\nbranch or disabled. Any branch name can be supplied, but will only\nsuccessfully be applied to a repository via inheritance if that branch\nexists for that repository. The `enabled` property can be used to enable (`true`)\nor disable (`false`) it. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. A request without a\n`production` property will leave the production branch unchanged.\n\nThe `branch_types` property contains the branch types to be updated.\nOnly the branch types passed will be updated. All updates will be\nrejected if it would leave the branching model in an invalid state.\nFor branch types this means that:\n\n1. The prefixes for all enabled branch types are valid. For example,\n   it is not possible to use '*' inside a Git prefix.\n2. A prefix of an enabled branch type must not be a prefix of another\n   enabled branch type. This is to ensure that a branch can be easily\n   classified by its prefix unambiguously.\n\nIt is possible to store an invalid prefix if that branch type would be\nleft disabled. Only the passed properties will be updated. The\nproperties not passed will be left unchanged. Each branch type must\nhave a `kind` property to identify it.\n\nThe `default_branch_deletion` property is a string. The value of `true`\nindicates to delete branches by default. The value of `false` indicates\nthat branches will not be deleted by default. A request without a\n`default_branch_deletion` property will leave it unchanged. Other values\nwould be ignored.",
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
        'Return a list of all default reviewers for a project. This is a list of users that will be added as default\nreviewers to pull requests for any repository within the project.',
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
        description: 'Returns the specified default reviewer.',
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
      response: { 200: 'User', 400: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Projects'],
        summary: 'Add the specific user as a default reviewer for the project',
        description:
          "Adds the specified user to the project's list of default reviewers. The method is\nidempotent. Accepts an optional body containing the `uuid` of the user to be added.",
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
      description: 'Returns all deploy keys belonging to a project.',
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
        'Create a new deploy key in a project.\n\nExample:\n```\n$ curl -X POST \\\n-H "Authorization <auth header>" \\\n-H "Content-type: application/json" \\\nhttps://api.bitbucket.org/2.0/workspaces/standard/projects/TEST_PROJECT/deploy-keys/ -d \\\n\'{\n    "key": "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQDAK/b1cHHDr/TEV1JGQl+WjCwStKG6Bhrv0rFpEsYlyTBm1fzN0VOJJYn4ZOPCPJwqse6fGbXntEs+BbXiptR+++HycVgl65TMR0b5ul5AgwrVdZdT7qjCOCgaSV74/9xlHDK8oqgGnfA7ZoBBU+qpVyaloSjBdJfLtPY/xqj4yHnXKYzrtn/uFc4Kp9Tb7PUg9Io3qohSTGJGVHnsVblq/rToJG7L5xIo0OxK0SJSQ5vuId93ZuFZrCNMXj8JDHZeSEtjJzpRCBEXHxpOPhAcbm4MzULgkFHhAVgp4JbkrT99/wpvZ7r9AdkTg7HGqL3rlaDrEcWfL7Lu6TnhBdq5 mleu@C02W454JHTD8",\n    "label": "mydeploykey"\n}\'\n```',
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
      description: 'Returns the deploy key belonging to a specific key ID.',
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
      description: 'This deletes a deploy key from a project.',
      operationId: 'deleteWorkspacesByWorkspaceProjectsByProject_keyDeployKeysByKey_id',
      security: [{ oauth2: ['project', 'project:admin'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsParams,
      response: {
        200: 'PaginatedProjectGroupPermissions',
        401: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Projects'],
        summary: 'List explicit group permissions for a project',
        description:
          'Returns a paginated list of explicit group permissions for the given project.\nThis endpoint does not support BBQL features.',
        operationId: 'getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroups',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slugParams,
      response: { 200: 'ProjectGroupPermission', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Projects'],
        summary: 'Get an explicit group permission for a project',
        description:
          'Returns the group permission for a given group and project.\n\nOnly users with admin permission for the project may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `create-repo`\n* `write`\n* `read`\n* `none`',
        operationId:
          'getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slug',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.putWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slugParams,
      body: 'BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema',
      response: {
        200: 'ProjectGroupPermission',
        400: 'Error',
        401: 'Error',
        402: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Projects'],
        summary: 'Update an explicit group permission for a project',
        description:
          'Updates the group permission, or grants a new permission if one does not already exist.\n\nOnly users with admin permission for the project may access this resource.\n\nDue to security concerns, the JWT and OAuth authentication methods are unsupported.\nThis is to ensure integrations and add-ons are not allowed to change permissions.\n\nPermissions can be:\n\n* `admin`\n* `create-repo`\n* `write`\n* `read`',
        operationId:
          'putWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slug',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/groups/:group_slug',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.deleteWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slugParams,
      response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Projects'],
        summary: 'Delete an explicit group permission for a project',
        description:
          'Deletes the project group permission between the requested project and group, if one exists.\n\nOnly users with admin permission for the project may access this resource.',
        operationId:
          'deleteWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigGroupsByGroup_slug',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersParams,
      response: {
        200: 'PaginatedProjectUserPermissions',
        401: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Projects'],
        summary: 'List explicit user permissions for a project',
        description:
          'Returns a paginated list of explicit user permissions for the given project.\nThis endpoint does not support BBQL features.',
        operationId: 'getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsers',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .get(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_idParams,
      response: { 200: 'ProjectUserPermission', 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Projects'],
        summary: 'Get an explicit user permission for a project',
        description:
          'Returns the explicit user permission for a given user and project.\n\nOnly users with admin permission for the project may access this resource.\n\nPermissions can be:\n\n* `admin`\n* `create-repo`\n* `write`\n* `read`\n* `none`',
        operationId:
          'getWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_id',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .put(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.putWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_idParams,
      body: 'BitbucketAppsPermissionsSerializersProjectPermissionUpdateSchema',
      response: {
        200: 'ProjectUserPermission',
        400: 'Error',
        401: 'Error',
        402: 'Error',
        403: 'Error',
        404: 'Error',
      },
      detail: {
        tags: ['Projects'],
        summary: 'Update an explicit user permission for a project',
        description:
          'Updates the explicit user permission for a given user and project. The selected\nuser must be a member of the workspace, and cannot be the workspace owner.\n\nOnly users with admin permission for the project may access this resource.\n\nDue to security concerns, the JWT and OAuth authentication methods are unsupported.\nThis is to ensure integrations and add-ons are not allowed to change permissions.\n\nPermissions can be:\n\n* `admin`\n* `create-repo`\n* `write`\n* `read`',
        operationId:
          'putWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_id',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .delete(
    '/workspaces/:workspace/projects/:project_key/permissions-config/users/:selected_user_id',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        WorkspacesModel.deleteWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_idParams,
      response: { 204: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
      detail: {
        tags: ['Projects'],
        summary: 'Delete an explicit user permission for a project',
        description:
          'Deletes the project user permission between the requested project and user, if one exists.\n\nOnly users with admin permission for the project may access this resource.\n\nDue to security concerns, the JWT and OAuth authentication methods are unsupported.\nThis is to ensure integrations and add-ons are not allowed to change permissions.',
        operationId:
          'deleteWorkspacesByWorkspaceProjectsByProject_keyPermissionsConfigUsersBySelected_user_id',
        security: [{ oauth2: ['project:admin'] }, { basic: [] }, { api_key: [] }],
      },
    },
  )
  .get('/workspaces/:workspace/pullrequests/:selected_user', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspacePullrequestsBySelected_userParams,
    query: WorkspacesModel.getWorkspacesByWorkspacePullrequestsBySelected_userQuery,
    response: { 200: 'PaginatedPullrequests', 404: 'Error' },
    detail: {
      tags: ['Workspaces', 'Pullrequests'],
      summary: 'List workspace pull requests for a user',
      description:
        'Returns all workspace pull requests authored by the specified user.\n\nBy default only open pull requests are returned. This can be controlled\nusing the `state` query parameter. To retrieve pull requests that are\nin one of multiple states, repeat the `state` parameter for each\nindividual state.\n\nThis endpoint also supports filtering and sorting of the results. See\n[filtering and sorting](/cloud/bitbucket/rest/intro/#filtering) for more details.',
      operationId: 'getWorkspacesByWorkspacePullrequestsBySelected_user',
      security: [{ oauth2: ['pullrequest'] }, { basic: [] }, { api_key: [] }],
    },
  })
  .get('/workspaces/:workspace/settings/gpg/public-key', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspacesByWorkspaceSettingsGpgPublicKeyParams,
    response: { 200: t.Void(), 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get the workspace system GPG public key(s)',
      description:
        'Returns the system public GPG key(s). In most cases a single key is returned.\nDuring a key rotation period, two keys may be returned.',
      operationId: 'getWorkspacesByWorkspaceSettingsGpgPublicKey',
      security: [{ oauth2: ['account'] }, { basic: [] }, { api_key: [] }],
    },
  })
