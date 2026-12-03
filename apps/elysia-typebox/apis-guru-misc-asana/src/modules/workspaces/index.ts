import { Elysia } from 'elysia'
import {
  AsanaNamedResourceSchema,
  AsanaResourceSchema,
  AuditLogEventSchema,
  AuditLogEventActorSchema,
  AuditLogEventContextSchema,
  AuditLogEventDetailsSchema,
  AuditLogEventResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingCompactSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  ProjectBaseSchema,
  ProjectBriefCompactSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  ProjectTemplateCompactSchema,
  StatusUpdateCompactSchema,
  TagBaseSchema,
  TagCompactSchema,
  TagResponseSchema,
  TaskCompactSchema,
  TeamCompactSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceRemoveUserRequestSchema,
  WorkspaceResponseSchema,
} from '../../components/schemas'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .model({
    AsanaNamedResource: AsanaNamedResourceSchema,
    AsanaResource: AsanaResourceSchema,
    AuditLogEvent: AuditLogEventSchema,
    AuditLogEventActor: AuditLogEventActorSchema,
    AuditLogEventContext: AuditLogEventContextSchema,
    AuditLogEventDetails: AuditLogEventDetailsSchema,
    AuditLogEventResource: AuditLogEventResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    CustomFieldSettingCompact: CustomFieldSettingCompactSchema,
    CustomFieldSettingResponse: CustomFieldSettingResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    ProjectBase: ProjectBaseSchema,
    ProjectBriefCompact: ProjectBriefCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectRequest: ProjectRequestSchema,
    ProjectResponse: ProjectResponseSchema,
    ProjectStatusBase: ProjectStatusBaseSchema,
    ProjectStatusCompact: ProjectStatusCompactSchema,
    ProjectStatusResponse: ProjectStatusResponseSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    TagBase: TagBaseSchema,
    TagCompact: TagCompactSchema,
    TagResponse: TagResponseSchema,
    TaskCompact: TaskCompactSchema,
    TeamCompact: TeamCompactSchema,
    UserBaseResponse: UserBaseResponseSchema,
    UserCompact: UserCompactSchema,
    WorkspaceAddUserRequest: WorkspaceAddUserRequestSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
    WorkspaceMembershipCompact: WorkspaceMembershipCompactSchema,
    WorkspaceRemoveUserRequest: WorkspaceRemoveUserRequestSchema,
    WorkspaceResponse: WorkspaceResponseSchema,
  })
  .get('/workspaces', ({ query }) => { throw new Error('Not implemented') }, {
    query: WorkspacesModel.getWorkspacesQuery,
    response: {
      200: WorkspacesModel.getWorkspacesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get multiple workspaces',
      description: 'Returns the compact records for all workspaces visible to the authorized user.',
      operationId: 'getWorkspaces',
    },
  })
  .get('/workspaces/:workspace_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspaceParams,
    query: WorkspacesModel.getWorkspaceQuery,
    response: {
      200: WorkspacesModel.getWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get a workspace',
      description: 'Returns the full workspace record for a single workspace.',
      operationId: 'getWorkspace',
    },
  })
  .put('/workspaces/:workspace_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.updateWorkspaceParams,
    query: WorkspacesModel.updateWorkspaceQuery,
    body: WorkspacesModel.updateWorkspaceBody,
    response: {
      200: WorkspacesModel.updateWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Update a workspace',
      description:
        'A specific, existing workspace can be updated by making a PUT request on the URL for that workspace. Only the fields provided in the data block will be updated; any unspecified fields will remain unchanged.\nCurrently the only field that can be modified for a workspace is its name.\nReturns the complete, updated workspace record.',
      operationId: 'updateWorkspace',
    },
  })
  .post('/workspaces/:workspace_gid/addUser', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.addUserForWorkspaceParams,
    query: WorkspacesModel.addUserForWorkspaceQuery,
    body: WorkspacesModel.addUserForWorkspaceBody,
    response: {
      200: WorkspacesModel.addUserForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Add a user to a workspace or organization',
      description:
        'Add a user to a workspace or organization.\nThe user can be referenced by their globally unique user ID or their email address. Returns the full user record for the invited user.',
      operationId: 'addUserForWorkspace',
    },
  })
  .get('/workspaces/:workspace_gid/audit_log_events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getAuditLogEventsParams,
    query: WorkspacesModel.getAuditLogEventsQuery,
    response: {
      200: WorkspacesModel.getAuditLogEventsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Audit log API'],
      summary: 'Get audit log events',
      description:
        'Retrieve the audit log events that have been captured in your domain.\n\nThis endpoint will return a list of [AuditLogEvent](/docs/audit-log-event) objects, sorted by creation time in ascending order. Note that the Audit Log API captures events from October 8th, 2021 and later. Queries for events before this date will not return results.\n\nThere are a number of query parameters (below) that can be used to filter the set of [AuditLogEvent](/docs/audit-log-event) objects that are returned in the response. Any combination of query parameters is valid. When no filters are provided, all of the events that have been captured in your domain will match.\n\nThe list of events will always be [paginated](/docs/pagination). The default limit is 1000 events. The next set of events can be retrieved using the `offset` from the previous response. If there are no events that match the provided filters in your domain, the endpoint will return `null` for the `next_page` field. Querying again with the same filters may return new events if they were captured after the last request. Once a response includes a `next_page` with an `offset`, subsequent requests can be made with the latest `offset` to poll for new events that match the provided filters.\n\nWhen no `offset` is provided, the response will begin with the oldest events that match the provided filters. It is important to note that [AuditLogEvent](/docs/audit-log-event) objects will be permanently deleted from our systems after 90 days. If you wish to keep a permanent record of these events, we recommend using a SIEM tool to ingest and store these logs.',
      operationId: 'getAuditLogEvents',
    },
  })
  .get('/workspaces/:workspace_gid/custom_fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getCustomFieldsForWorkspaceParams,
    query: WorkspacesModel.getCustomFieldsForWorkspaceQuery,
    response: {
      200: WorkspacesModel.getCustomFieldsForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom fields'],
      summary: "Get a workspace's custom fields",
      description:
        'Returns a list of the compact representation of all of the custom fields in a workspace.',
      operationId: 'getCustomFieldsForWorkspace',
    },
  })
  .get('/workspaces/:workspace_gid/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getProjectsForWorkspaceParams,
    query: WorkspacesModel.getProjectsForWorkspaceQuery,
    response: {
      200: WorkspacesModel.getProjectsForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get all projects in a workspace',
      description:
        'Returns the compact project records for all projects in the workspace.\n*Note: This endpoint may timeout for large domains. Prefer the `/teams/{team_gid}/projects` endpoint.*',
      operationId: 'getProjectsForWorkspace',
    },
  })
  .post('/workspaces/:workspace_gid/projects', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.createProjectForWorkspaceParams,
    query: WorkspacesModel.createProjectForWorkspaceQuery,
    body: WorkspacesModel.createProjectForWorkspaceBody,
    response: {
      201: WorkspacesModel.createProjectForWorkspaceResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a project in a workspace',
      description:
        'Returns the compact project records for all projects in the workspace.\n\nIf the workspace for your project is an organization, you must also\nsupply a team to share the project with.\n\nReturns the full record of the newly created project.',
      operationId: 'createProjectForWorkspace',
    },
  })
  .post('/workspaces/:workspace_gid/removeUser', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.removeUserForWorkspaceParams,
    query: WorkspacesModel.removeUserForWorkspaceQuery,
    body: WorkspacesModel.removeUserForWorkspaceBody,
    response: {
      204: WorkspacesModel.removeUserForWorkspaceResponse204,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Remove a user from a workspace or organization',
      description:
        'Remove a user from a workspace or organization.\nThe user making this call must be an admin in the workspace. The user can be referenced by their globally unique user ID or their email address.\nReturns an empty data record.',
      operationId: 'removeUserForWorkspace',
    },
  })
  .get('/workspaces/:workspace_gid/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getTagsForWorkspaceParams,
    query: WorkspacesModel.getTagsForWorkspaceQuery,
    response: {
      200: WorkspacesModel.getTagsForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get tags in a workspace',
      description:
        'Returns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
      operationId: 'getTagsForWorkspace',
    },
  })
  .post('/workspaces/:workspace_gid/tags', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.createTagForWorkspaceParams,
    query: WorkspacesModel.createTagForWorkspaceQuery,
    body: WorkspacesModel.createTagForWorkspaceBody,
    response: {
      201: WorkspacesModel.createTagForWorkspaceResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Create a tag in a workspace',
      description:
        'Creates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
      operationId: 'createTagForWorkspace',
    },
  })
  .get('/workspaces/:workspace_gid/tasks/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.searchTasksForWorkspaceParams,
    query: WorkspacesModel.searchTasksForWorkspaceQuery,
    response: {
      200: WorkspacesModel.searchTasksForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Search tasks in a workspace',
      description:
        "To mirror the functionality of the Asana web app's advanced search feature, the Asana API has a task search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace - The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](https://developers.asana.com/docs/#pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a task that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](https://developers.asana.com/docs/#rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n\n\nFor example, if the gid of the custom field is 12345, these query parameter to find tasks where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field\n\n*Note: If you specify `projects.any` and `sections.any`, you will receive tasks for the project **and** tasks for the section. If you're looking for only tasks in a section, omit the `projects.any` from the request.*",
      operationId: 'searchTasksForWorkspace',
    },
  })
  .get('/workspaces/:workspace_gid/teams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getTeamsForWorkspaceParams,
    query: WorkspacesModel.getTeamsForWorkspaceQuery,
    response: {
      200: WorkspacesModel.getTeamsForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get teams in a workspace',
      description:
        'Returns the compact records for all teams in the workspace visible to the authorized user.',
      operationId: 'getTeamsForWorkspace',
    },
  })
  .get('/workspaces/:workspace_gid/typeahead', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.typeaheadForWorkspaceParams,
    query: WorkspacesModel.typeaheadForWorkspaceQuery,
    response: {
      200: WorkspacesModel.typeaheadForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Typeahead'],
      summary: 'Get objects via typeahead',
      description:
        "Retrieves objects in the workspace based via an auto-completion/typeahead\nsearch algorithm. This feature is meant to provide results quickly, so do\nnot rely on this API to provide extremely accurate search results. The\nresult set is limited to a single page of results with a maximum size, so\nyou won’t be able to fetch large numbers of results.\n\nThe typeahead search API provides search for objects from a single\nworkspace. This endpoint should be used to query for objects when\ncreating an auto-completion/typeahead search feature. This API is meant\nto provide results quickly and should not be relied upon for accurate or\nexhaustive search results. The results sets are limited in size and\ncannot be paginated.\n\nQueries return a compact representation of each object which is typically\nthe gid and name fields. Interested in a specific set of fields or all of\nthe fields?! Of course you are. Use field selectors to manipulate what\ndata is included in a response.\n\nResources with type `user` are returned in order of most contacted to\nleast contacted. This is determined by task assignments, adding the user\nto projects, and adding the user as a follower to tasks, messages,\netc.\n\nResources with type `project` are returned in order of recency. This is\ndetermined when the user visits the project, is added to the project, and\ncompletes tasks in the project.\n\nResources with type `task` are returned with priority placed on tasks\nthe user is following, but no guarantee on the order of those tasks.\n\nResources with type `project_template` are returned with priority\nplaced on favorited project templates.\n\nLeaving the `query` string empty or omitted will give you results, still\nfollowing the resource ordering above. This could be used to list users or\nprojects that are relevant for the requesting user's api token.",
      operationId: 'typeaheadForWorkspace',
    },
  })
  .get('/workspaces/:workspace_gid/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getUsersForWorkspaceParams,
    query: WorkspacesModel.getUsersForWorkspaceQuery,
    response: {
      200: WorkspacesModel.getUsersForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get users in a workspace or organization',
      description:
        'Returns the compact records for all users in the specified workspace or organization.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      operationId: 'getUsersForWorkspace',
    },
  })
  .get('/workspaces/:workspace_gid/workspace_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspaceMembershipsForWorkspaceParams,
    query: WorkspacesModel.getWorkspaceMembershipsForWorkspaceQuery,
    response: { 200: WorkspacesModel.getWorkspaceMembershipsForWorkspaceResponse200 },
    detail: {
      tags: ['Workspace memberships'],
      summary: 'Get the workspace memberships for a workspace',
      description: 'Returns the compact workspace membership records for the workspace.',
      operationId: 'getWorkspaceMembershipsForWorkspace',
    },
  })
