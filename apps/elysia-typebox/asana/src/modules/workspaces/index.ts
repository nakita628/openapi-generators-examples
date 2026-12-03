import { Elysia } from 'elysia'
import {
  AgentCompactSchema,
  AiStudioRunCompactSchema,
  AiStudioRunResponseSchema,
  AiStudioSeatCompactSchema,
  AiStudioSeatResponseSchema,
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
  CustomTypeCompactSchema,
  CustomTypeStatusOptionCompactSchema,
  EffectiveTaskMembershipSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  EventResponseSchema,
  LikeSchema,
  NextPageSchema,
  ProjectBaseSchema,
  ProjectBriefCompactSchema,
  ProjectCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  ProjectTemplateCompactSchema,
  RecordItemCompactSchema,
  SectionCompactSchema,
  StatusUpdateCompactSchema,
  TableCompactSchema,
  TagBaseSchema,
  TagCompactSchema,
  TagCreateTagForWorkspaceRequestSchema,
  TagResponseSchema,
  TaskBaseSchema,
  TaskCompactSchema,
  TaskMembershipSchema,
  TaskResponseSchema,
  TeamCompactSchema,
  UserBaseResponseSchema,
  UserCompactSchema,
  UserResponseSchema,
  UserUpdateRequestSchema,
  WorkspaceAddUserRequestSchema,
  WorkspaceCompactSchema,
  WorkspaceMembershipCompactSchema,
  WorkspaceRemoveUserRequestSchema,
  WorkspaceResponseSchema,
} from '../../components/schemas'
import { WorkspacesModel } from './model'

export const workspaces = new Elysia()
  .model({
    AgentCompact: AgentCompactSchema,
    AiStudioRunCompact: AiStudioRunCompactSchema,
    AiStudioRunResponse: AiStudioRunResponseSchema,
    AiStudioSeatCompact: AiStudioSeatCompactSchema,
    AiStudioSeatResponse: AiStudioSeatResponseSchema,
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
    CustomTypeCompact: CustomTypeCompactSchema,
    CustomTypeStatusOptionCompact: CustomTypeStatusOptionCompactSchema,
    EffectiveTaskMembership: EffectiveTaskMembershipSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    EventResponse: EventResponseSchema,
    Like: LikeSchema,
    NextPage: NextPageSchema,
    ProjectBase: ProjectBaseSchema,
    ProjectBriefCompact: ProjectBriefCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectRequest: ProjectRequestSchema,
    ProjectResponse: ProjectResponseSchema,
    ProjectStatusBase: ProjectStatusBaseSchema,
    ProjectStatusCompact: ProjectStatusCompactSchema,
    ProjectStatusResponse: ProjectStatusResponseSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    RecordItemCompact: RecordItemCompactSchema,
    SectionCompact: SectionCompactSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    TableCompact: TableCompactSchema,
    TagBase: TagBaseSchema,
    TagCompact: TagCompactSchema,
    TagCreateTagForWorkspaceRequest: TagCreateTagForWorkspaceRequestSchema,
    TagResponse: TagResponseSchema,
    TaskBase: TaskBaseSchema,
    TaskCompact: TaskCompactSchema,
    TaskMembership: TaskMembershipSchema,
    TaskResponse: TaskResponseSchema,
    TeamCompact: TeamCompactSchema,
    UserBaseResponse: UserBaseResponseSchema,
    UserCompact: UserCompactSchema,
    UserResponse: UserResponseSchema,
    UserUpdateRequest: UserUpdateRequestSchema,
    WorkspaceAddUserRequest: WorkspaceAddUserRequestSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
    WorkspaceMembershipCompact: WorkspaceMembershipCompactSchema,
    WorkspaceRemoveUserRequest: WorkspaceRemoveUserRequestSchema,
    WorkspaceResponse: WorkspaceResponseSchema,
  })
  .get('/workspaces/:workspace_gid/agents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getAgentsForWorkspaceParams,
    query: WorkspacesModel.getAgentsForWorkspaceQuery,
    response: {
      200: WorkspacesModel.getAgentsForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Agents'],
      summary: 'Get a list of agents in a workspace',
      description:
        'Returns the compact records of agents (AI Teammates) configured. Use `opt_fields` to request additional fields in the workspace.',
      operationId: 'getAgentsForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/workspaces/:workspace_gid/ai_studio/runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getAiStudioRunsParams,
    query: WorkspacesModel.getAiStudioRunsQuery,
    response: {
      200: WorkspacesModel.getAiStudioRunsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['AI Studio usage API'],
      summary: 'Get AI Studio credit utilization',
      description:
        'Returns one row per AI Studio run (rule execution) for the workspace, in ascending order (oldest first) so that incremental consumers can poll forward. Each row describes what ran, who it is attributed to, the model used, and the credits consumed.\n\nCredit data is available from January 8th, 2025 onward, and is queryable for the full history since then (there is no limit on how far back you can query). A `start_at` earlier than January 8th, 2025 is silently clamped; it is not an error.\n\nThe list is always [paginated](/docs/pagination). When more results exist, the response includes a `next_page` with an `offset` that can be used to retrieve the next set of rows. The row `gid` is stable and can be used to de-duplicate rows across incremental loads.\n\nThis endpoint is restricted to [service accounts](https://help.asana.com/s/article/service-accounts) in organizations licensed for AI Studio.',
      operationId: 'getAiStudioRuns',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/workspaces/:workspace_gid/ai_studio/seats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getAiStudioSeatsParams,
    query: WorkspacesModel.getAiStudioSeatsQuery,
    response: {
      200: WorkspacesModel.getAiStudioSeatsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['AI Studio usage API'],
      summary: 'Get AI Studio seats',
      description:
        'Returns a current snapshot of AI Studio seat allocations for the workspace — who has access, at what license tier, and the state of each seat. This is a point-in-time snapshot; customers build their own history tables on top of periodic pulls.\n\nThe list is always [paginated](/docs/pagination). When more results exist, the response includes a `next_page` with an `offset` that can be used to retrieve the next set of rows.\n\nThis endpoint is restricted to [service accounts](https://help.asana.com/s/article/service-accounts) in organizations licensed for AI Studio.',
      operationId: 'getAiStudioSeats',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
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
        'Retrieve the audit log events that have been captured in your domain.\n\nThis endpoint will return a list of [AuditLogEvent](/reference/audit-log-api) objects, sorted by creation time in ascending order. Note that the Audit Log API captures events from October 8th, 2021 and later. Queries for events before this date will not return results.\n\nThere are a number of query parameters (below) that can be used to filter the set of [AuditLogEvent](/reference/audit-log-api) objects that are returned in the response. Any combination of query parameters is valid. When no filters are provided, all of the events that have been captured in your domain will match.\n\nThe list of events will always be [paginated](/docs/pagination). The default limit is 1000 events. The next set of events can be retrieved using the `offset` from the previous response. If there are no events that match the provided filters in your domain, the endpoint will return `null` for the `next_page` field. Querying again with the same filters may return new events if they were captured after the last request. Once a response includes a `next_page` with an `offset`, subsequent requests can be made with the latest `offset` to poll for new events that match the provided filters.\n\n*Note: If the filters you provided match events in your domain and `next_page` is present in the response, we will continue to send `next_page` on subsequent requests even when there are no more events that match the filters. This was put in place so that you can implement an audit log stream that will return future events that match these filters. If you are not interested in future events that match the filters you have defined, you can rely on checking empty `data` response for the end of current events that match your filters.*\n\nWhen no `offset` is provided, the response will begin with the oldest events that match the provided filters. It is important to note that [AuditLogEvent](/reference/audit-log-api) objects will be permanently deleted from our systems after 90 days. If you wish to keep a permanent record of these events, we recommend using a SIEM tool to ingest and store these logs.',
      operationId: 'getAuditLogEvents',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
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
        '<b>Required scope: </b><code>custom_fields:read</code>\n\nReturns a list of the compact representation of all of the custom fields in a workspace.',
      operationId: 'getCustomFieldsForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['custom_fields:read'] }],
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
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for all projects in the workspace.\n*Note: This endpoint may timeout for large domains. To fetch projects shared with a specific team, use `GET /memberships` with `member` set to the team GID and `resource_subtype` set to `project_membership`.*',
      operationId: 'getProjectsForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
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
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates a project in the workspace.\n\nIf the workspace for your project is an organization, you must also\nsupply a team to share the project with.\n\nReturns the full record of the newly created project.',
      operationId: 'createProjectForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .get('/workspaces/:workspace_gid/projects/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.searchProjectsForWorkspaceParams,
    query: WorkspacesModel.searchProjectsForWorkspaceQuery,
    response: {
      200: WorkspacesModel.searchProjectsForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Search projects in a workspace',
      description:
        "<b>Required scope: </b><code>projects:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, the Asana API has a project search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace\n- The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](/docs/pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a project that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\nBecause of this delay, the search endpoint is not suited for use cases that require immediate consistency after writes. If you need read-your-write behavior or strongly consistent results, we recommend using [Get multiple projects](/reference/getprojects) instead.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](/docs/rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n\n\nFor example, if the gid of the custom field is 12345, the query parameter to find projects where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field",
      operationId: 'searchProjectsForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    },
  })
  .get('/workspaces/:workspace_gid/records/search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.searchRecordsForWorkspaceParams,
    query: WorkspacesModel.searchRecordsForWorkspaceQuery,
    response: {
      200: WorkspacesModel.searchRecordsForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Records'],
      summary: 'Search records in a workspace',
      description:
        "<b>Required scope: </b><code>records:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, this endpoint allows you to build complex filters to find and retrieve records across all of a workspace's tables.\nCustom field filters are also supported, using the same `custom_fields.{gid}.*` query parameters documented for [task search](/reference/searchtasksforworkspace).\n#### Premium access\nLike task search, this endpoint is only available to premium Asana users. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana are forwarded to our search infrastructure to be indexed, which can take between 10 and 60 seconds to complete under normal operation. If you need read-your-write behavior, use [Get records in a table](/reference/getrecordsfortable) instead.",
      operationId: 'searchRecordsForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['records:read'] }],
    },
  })
  .get('/workspaces/:workspace_gid/tables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getTablesForWorkspaceParams,
    query: WorkspacesModel.getTablesForWorkspaceQuery,
    response: {
      200: WorkspacesModel.getTablesForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tables'],
      summary: 'Get tables in a workspace',
      description:
        '<b>Required scope: </b><code>tables:read</code>\n\nReturns the compact table records for all tables in the given workspace.',
      operationId: 'getTablesForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['tables:read'] }],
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
        '<b>Required scope: </b><code>tags:read</code>\n\nReturns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
      operationId: 'getTagsForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:read'] }],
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
        '<b>Required scope: </b><code>tags:write</code>\n\nCreates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
      operationId: 'createTagForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:write'] }],
    },
  })
  .get('/workspaces/:workspace_gid/tasks/custom_id/:custom_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getTaskForCustomIDParams,
    response: {
      200: WorkspacesModel.getTaskForCustomIDResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get a task for a given custom ID',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>effective_memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type_status_option</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>actual_time_minutes</code></td>\n    <td><code>time_tracking_entries:read</code></td>\n  </tr>\n</table>\n\nReturns a task given a custom ID shortcode.',
      operationId: 'getTaskForCustomID',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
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
        "<b>Required scope: </b><code>tasks:read</code>\n\nTo mirror the functionality of the Asana web app's advanced search feature, the Asana API has a task search endpoint that allows you to build complex filters to find and retrieve the exact data you need.\n#### Premium access\nLike the Asana web product's advance search feature, this search endpoint will only be available to premium Asana users. A user is premium if any of the following is true:\n\n- The workspace in which the search is being performed is a premium workspace\n- The user is a member of a premium team inside the workspace\n\nEven if a user is only a member of a premium team inside a non-premium workspace, search will allow them to find data anywhere in the workspace, not just inside the premium team. Making a search request using credentials of a non-premium user will result in a `402 Payment Required` error.\n#### Pagination\nSearch results are not stable; repeating the same query multiple times may return the data in a different order, even if the data do not change. Because of this, the traditional [pagination](/docs/pagination) available elsewhere in the Asana API is not available here. However, you can paginate manually by sorting the search results by their creation time and then modifying each subsequent query to exclude data you have already seen. Page sizes are limited to a maximum of 100 items, and can be specified by the `limit` query parameter.\n#### Eventual consistency\nChanges in Asana (regardless of whether they’re made though the web product or the API) are forwarded to our search infrastructure to be indexed. This process can take between 10 and 60 seconds to complete under normal operation, and longer during some production incidents. Making a change to a task that would alter its presence in a particular search query will not be reflected immediately. This is also true of the advanced search feature in the web product.\nBecause of this delay, the search endpoint is not suited for use cases that require immediate consistency after writes. If you need read-your-write behavior or strongly consistent results, we recommend using [Get multiple tasks](/reference/gettasks) instead.\n#### Rate limits\nYou may receive a `429 Too Many Requests` response if you hit any of our [rate limits](/docs/rate-limits).\n#### Custom field parameters\n| Parameter name | Custom field type | Accepted type |\n|---|---|---|\n| custom_fields.{gid}.is_set | All | Boolean |\n| custom_fields.{gid}.value | Text | String |\n| custom_fields.{gid}.value | Number | Number |\n| custom_fields.{gid}.value | Enum | Enum option ID |\n| custom_fields.{gid}.value | Date | ISO 8601 date string (yyyy-mm-dd) |\n| custom_fields.{gid}.starts_with | Text only | String |\n| custom_fields.{gid}.ends_with | Text only | String |\n| custom_fields.{gid}.contains | Text only | String |\n| custom_fields.{gid}.less_than | Number only | Number |\n| custom_fields.{gid}.greater_than | Number only | Number |\n| custom_fields.{gid}.before | Date only | ISO 8601 date string (yyyy-mm-dd) |\n| custom_fields.{gid}.after | Date only | ISO 8601 date string (yyyy-mm-dd) |\n\n\nFor example, if the gid of the custom field is 12345, the query parameter to find tasks where it is set would be `custom_fields.12345.is_set=true`. To match an exact value for an enum custom field, use the gid of the desired enum option and not the name of the enum option: `custom_fields.12345.value=67890`. To find tasks with a date custom field before April 21, 2026, use `custom_fields.12345.before=2026-04-21`.\n\n**Not Supported**: searching for multiple exact matches of a custom field, searching for multi-enum custom field\n\n#### Custom task type parameters\n| Parameter name | Accepted type |\n|---|---|\n| custom_types.{gid}.custom_type_status_option.gid | Enum option GID |\n\nThis parameter filters tasks by their custom task status option. The `{gid}` is the GID of the custom task type, and the value is the GID of a valid status option for that type's status field.\n\n**Requirements**:\n- `resource_subtype=custom` must be set when using this parameter.\n- Only one `custom_types.*` parameter may be specified per request.\n- The provided custom task type GID must reference a valid custom object type.\n- The status option GID must be a valid option for the custom type's status field.\n- Cannot be combined with `custom_fields.{status_field_gid}.value` when `{status_field_gid}` is the status field belonging to the same custom task type.\n\nFor example, to find custom tasks of type `12345` with status option `67890`: `custom_types.12345.custom_type_status_option.gid=67890&resource_subtype=custom`.\n\n*Note: If you specify `projects.any` and `sections.any`, you will receive tasks for the project **and** tasks for the section. If you're looking for only tasks in a section, omit the `projects.any` from the request.*",
      operationId: 'searchTasksForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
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
        '<b>Required scope: </b><code>teams:read</code>\n\nReturns the compact records for all teams in the workspace visible to the authorized user.',
      operationId: 'getTeamsForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['teams:read'] }],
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
        "<b>Required scope: </b><code>workspaces.typeahead:read</code>\n\nRetrieves objects in the workspace based via an auto-completion/typeahead\nsearch algorithm. This feature is meant to provide results quickly, so do\nnot rely on this API to provide extremely accurate search results. The\nresult set is limited to a single page of results with a maximum size, so\nyou won’t be able to fetch large numbers of results.\n\nThe typeahead search API provides search for objects from a single\nworkspace. This endpoint should be used to query for objects when\ncreating an auto-completion/typeahead search feature. This API is meant\nto provide results quickly and should not be relied upon for accurate or\nexhaustive search results. The results sets are limited in size and\ncannot be paginated.\n\nQueries return a compact representation of each object which is typically\nthe gid and name fields. Interested in a specific set of fields or all of\nthe fields?! Of course you are. Use field selectors to manipulate what\ndata is included in a response.\n\nResources with type `user` are returned in order of most contacted to\nleast contacted. This is determined by task assignments, adding the user\nto projects, and adding the user as a follower to tasks, messages,\netc.\n\nResources with type `project` are returned in order of recency. This is\ndetermined when the user visits the project, is added to the project, and\ncompletes tasks in the project.\n\nResources with type `task` are returned with priority placed on tasks\nthe user is following, but no guarantee on the order of those tasks.\n\nResources with type `project_template` are returned with priority\nplaced on favorited project templates.\n\nLeaving the `query` string empty or omitted will give you results, still\nfollowing the resource ordering above. This could be used to list users or\nprojects that are relevant for the requesting user's api token.\n\nThe `agent` type returns only agents, currently limited to AI Teammates, which are Asana's first-party agents. The `actor` type returns a combined set of users and agents.",
      operationId: 'typeaheadForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['workspaces.typeahead:read'] }],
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
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the compact records for all users in the specified workspace or organization.\nResults are sorted alphabetically and limited to 2000. For more results use the `/users` endpoint.',
      operationId: 'getUsersForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    },
  })
  .get('/workspaces/:workspace_gid/users/:user_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getUserForWorkspaceParams,
    query: WorkspacesModel.getUserForWorkspaceQuery,
    response: {
      200: WorkspacesModel.getUserForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: 'Get a user in a workspace or organization',
      description:
        '<b>Required scope: </b><code>users:read</code>\n\nReturns the full user record for the single user with the provided ID in the specified workspace or organization.',
      operationId: 'getUserForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['users:read'] }],
    },
  })
  .put('/workspaces/:workspace_gid/users/:user_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.updateUserForWorkspaceParams,
    query: WorkspacesModel.updateUserForWorkspaceQuery,
    body: WorkspacesModel.updateUserForWorkspaceBody,
    response: {
      200: WorkspacesModel.updateUserForWorkspaceResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a user in a workspace or organization',
      description:
        'An existing user can be updated by making a PUT request on the URL for that user in the specified workspace or organization. Only the fields provided in the `data` block will be updated; any unspecified fields will remain unchanged.',
      operationId: 'updateUserForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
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
      description:
        '<b>Required scope: </b><code>workspaces:read</code>\n\nReturns the compact records for all workspaces visible to the authorized user.',
      operationId: 'getWorkspaces',
      security: [{ personalAccessToken: [] }, { oauth2: ['workspaces:read'] }],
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
      description:
        '<b>Required scope: </b><code>workspaces:read</code>\n\nReturns the full workspace record for a single workspace.',
      operationId: 'getWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: ['workspaces:read'] }],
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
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
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/workspaces/:workspace_gid/removeUser', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.removeUserForWorkspaceParams,
    query: WorkspacesModel.removeUserForWorkspaceQuery,
    body: WorkspacesModel.removeUserForWorkspaceBody,
    response: {
      200: WorkspacesModel.removeUserForWorkspaceResponse200,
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
        'Remove a user from a workspace or organization.\n\nThe user making this call must be an admin in the workspace. The user can\nbe referenced by their globally unique user ID or their email address.\n\nWhen invoked using a **Service Account Token (SAT)**, this endpoint follows the same behavior as the\n[SCIM API Delete endpoint](/docs/scim).\nTo learn more about how Asana handles user deprovisioning, refer to our\n[Help Center article on deprovisioning users](https://help.asana.com/s/article/user-deprovisioning).\n\nWhen invoked using a **Personal Access Token (PAT)**, the endpoint behaves similarly, except that\nownership of the user’s resources is transferred to the **PAT owner** instead of the admin\n[specified in the Admin Console](https://help.asana.com/s/article/user-deprovisioning#gl-deprovisioning).\n\n**Note:** If you wish to retain access to a user’s private resources\n(i.e., those visible only to that user), you have to make them public manually\n(or ask the user to do so) before removal.\n\nReturns an empty data record.',
      operationId: 'removeUserForWorkspace',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/workspaces/:workspace_gid/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WorkspacesModel.getWorkspaceEventsParams,
    query: WorkspacesModel.getWorkspaceEventsQuery,
    response: {
      200: WorkspacesModel.getWorkspaceEventsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Workspaces'],
      summary: 'Get workspace events',
      description:
        'Returns the full record for all events that have occurred since the sync token was created.\nThe response is a list of events and the schema of each event is as described [here](/reference/events).\nAsana limits a single sync token to 1000 events. If more than 1000 events exist for a given domain, `has_more: true` will be returned in the response, indicating that there are more events to pull.',
      operationId: 'getWorkspaceEvents',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
