import { Elysia } from 'elysia'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  AsanaNamedResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldCreateRequestSchema,
  CustomFieldRequestSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingCompactSchema,
  CustomFieldSettingResponseSchema,
  CustomTypeCompactSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  GraphExportCompactSchema,
  JobCompactSchema,
  MemberCompactSchema,
  NextPageSchema,
  PortfolioCompactSchema,
  ProjectBaseSchema,
  ProjectBriefBaseSchema,
  ProjectBriefCompactSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectPortfolioSettingCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusRequestSchema,
  ProjectStatusResponseSchema,
  ProjectTemplateCompactSchema,
  ProjectUpdateRequestSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
  ResourceExportCompactSchema,
  SectionCompactSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  StatusUpdateCompactSchema,
  TaskCompactSchema,
  TaskCountResponseSchema,
  TeamCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    AddCustomFieldSettingRequest: AddCustomFieldSettingRequestSchema,
    AddFollowersRequest: AddFollowersRequestSchema,
    AddMembersRequest: AddMembersRequestSchema,
    AsanaNamedResource: AsanaNamedResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldCreateRequest: CustomFieldCreateRequestSchema,
    CustomFieldRequest: CustomFieldRequestSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    CustomFieldSettingCompact: CustomFieldSettingCompactSchema,
    CustomFieldSettingResponse: CustomFieldSettingResponseSchema,
    CustomTypeCompact: CustomTypeCompactSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GraphExportCompact: GraphExportCompactSchema,
    JobCompact: JobCompactSchema,
    MemberCompact: MemberCompactSchema,
    NextPage: NextPageSchema,
    PortfolioCompact: PortfolioCompactSchema,
    ProjectBase: ProjectBaseSchema,
    ProjectBriefBase: ProjectBriefBaseSchema,
    ProjectBriefCompact: ProjectBriefCompactSchema,
    ProjectBriefRequest: ProjectBriefRequestSchema,
    ProjectBriefResponse: ProjectBriefResponseSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectDuplicateRequest: ProjectDuplicateRequestSchema,
    ProjectMembershipCompact: ProjectMembershipCompactSchema,
    ProjectPortfolioSettingCompact: ProjectPortfolioSettingCompactSchema,
    ProjectRequest: ProjectRequestSchema,
    ProjectResponse: ProjectResponseSchema,
    ProjectSaveAsTemplateRequest: ProjectSaveAsTemplateRequestSchema,
    ProjectSectionInsertRequest: ProjectSectionInsertRequestSchema,
    ProjectStatusBase: ProjectStatusBaseSchema,
    ProjectStatusCompact: ProjectStatusCompactSchema,
    ProjectStatusRequest: ProjectStatusRequestSchema,
    ProjectStatusResponse: ProjectStatusResponseSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    ProjectUpdateRequest: ProjectUpdateRequestSchema,
    RemoveCustomFieldSettingRequest: RemoveCustomFieldSettingRequestSchema,
    RemoveFollowersRequest: RemoveFollowersRequestSchema,
    RemoveMembersRequest: RemoveMembersRequestSchema,
    ResourceExportCompact: ResourceExportCompactSchema,
    SectionCompact: SectionCompactSchema,
    SectionRequest: SectionRequestSchema,
    SectionResponse: SectionResponseSchema,
    StatusUpdateCompact: StatusUpdateCompactSchema,
    TaskCompact: TaskCompactSchema,
    TaskCountResponse: TaskCountResponseSchema,
    TeamCompact: TeamCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/projects/:project_gid/custom_field_settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getCustomFieldSettingsForProjectParams,
    query: ProjectsModel.getCustomFieldSettingsForProjectQuery,
    response: {
      200: ProjectsModel.getCustomFieldSettingsForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Custom field settings'],
      summary: "Get a project's custom fields",
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns a list of all of the custom fields settings on a project, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [documentation for input/output options](https://developers.asana.com/docs/inputoutput-options) for more information.',
      operationId: 'getCustomFieldSettingsForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    },
  })
  .post('/projects/:project_gid/project_briefs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectBriefParams,
    query: ProjectsModel.createProjectBriefQuery,
    body: ProjectsModel.createProjectBriefBody,
    response: {
      201: ProjectsModel.createProjectBriefResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project briefs'],
      summary: 'Create a project brief',
      description:
        'Creates a new project brief.\n\nReturns the full record of the newly created project brief.',
      operationId: 'createProjectBrief',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/projects/:project_gid/project_memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectMembershipsForProjectParams,
    query: ProjectsModel.getProjectMembershipsForProjectQuery,
    response: {
      200: ProjectsModel.getProjectMembershipsForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project memberships'],
      summary: 'Get memberships from a project',
      description: 'Returns the compact project membership records for the project.',
      operationId: 'getProjectMembershipsForProject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/projects/:project_gid/project_portfolio_settings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectPortfolioSettingsForProjectParams,
    query: ProjectsModel.getProjectPortfolioSettingsForProjectQuery,
    response: {
      200: ProjectsModel.getProjectPortfolioSettingsForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project portfolio settings'],
      summary: 'Get project portfolio settings for a project',
      description:
        '<b>Required scope: </b><code>project_portfolio_settings:read</code>\n\nReturns a compact representation of all of the project portfolio settings for the given project.',
      operationId: 'getProjectPortfolioSettingsForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['project_portfolio_settings:read'] }],
    },
  })
  .get('/projects/:project_gid/project_statuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectStatusesForProjectParams,
    query: ProjectsModel.getProjectStatusesForProjectQuery,
    response: {
      200: ProjectsModel.getProjectStatusesForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project statuses'],
      summary: 'Get statuses from a project',
      description:
        '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nReturns the compact project status update records for all updates on the project.',
      operationId: 'getProjectStatusesForProject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/projects/:project_gid/project_statuses', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createProjectStatusForProjectParams,
    query: ProjectsModel.createProjectStatusForProjectQuery,
    body: ProjectsModel.createProjectStatusForProjectBody,
    response: {
      201: ProjectsModel.createProjectStatusForProjectResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Project statuses'],
      summary: 'Create a project status',
      description:
        '*Deprecated: new integrations should prefer the `/status_updates` route.*\n\nCreates a new status update on the project.\n\nReturns the full record of the newly created project status update.',
      operationId: 'createProjectStatusForProject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.getProjectsQuery,
    response: {
      200: ProjectsModel.getProjectsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get multiple projects',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact project records for some filtered set of projects. Use one or more of the parameters provided to filter the projects returned.\n*Note: This endpoint may timeout for large domains. Try filtering by team!*\n**The `team` filter is deprecated.** Please use `GET /memberships` with `{ member: team, resource_subtype: project_membership }` to find projects shared with a team.',
      operationId: 'getProjects',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    },
  })
  .post('/projects', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.createProjectQuery,
    body: ProjectsModel.createProjectBody,
    response: {
      201: ProjectsModel.createProjectResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreate a new project in a workspace or team.\n\nEvery project is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe `workspace` parameter regardless of whether or not it is an\norganization.\n\nIf the workspace for your project is an organization, you must also\nsupply a `team` to share the project with.\n\nReturns the full record of the newly created project.\n\n**Deprecation notice:** The `team` parameter and the `private_to_team`\nvalue for `privacy_setting` are deprecated. When either is included in\nthe request, the `Asana-Change` response header will indicate an affected\ndeprecation. Clients should switch to using `POST /memberships` with\n`{ parent: project, member: team }` to share a project with a team after\ncreation.',
      operationId: 'createProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .get('/projects/:project_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectParams,
    query: ProjectsModel.getProjectQuery,
    response: {
      200: ProjectsModel.getProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get a project',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nReturns the complete project record for a single project.',
      operationId: 'getProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    },
  })
  .put('/projects/:project_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectParams,
    query: ProjectsModel.updateProjectQuery,
    body: ProjectsModel.updateProjectBody,
    response: {
      200: ProjectsModel.updateProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nA specific, existing project can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated project record.\n\n**Deprecation notice:** Updating the `team` field is deprecated. When this\nfield is included in the request, the `Asana-Change` response header will\nindicate an affected deprecation. Clients should switch to using\n`POST /memberships` with `{ parent: project, member: team }` to share a\nproject with a team.',
      operationId: 'updateProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .delete('/projects/:project_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteProjectParams,
    query: ProjectsModel.deleteProjectQuery,
    response: {
      200: ProjectsModel.deleteProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Delete a project',
      description:
        '<b>Required scope: </b><code>projects:delete</code>\n\nA specific, existing project can be deleted by making a DELETE request on\nthe URL for that project.\n\nReturns an empty data record.',
      operationId: 'deleteProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:delete'] }],
    },
  })
  .post('/projects/:project_gid/duplicate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.duplicateProjectParams,
    query: ProjectsModel.duplicateProjectQuery,
    body: ProjectsModel.duplicateProjectBody,
    response: {
      201: ProjectsModel.duplicateProjectResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Duplicate a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
      operationId: 'duplicateProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .post('/projects/:project_gid/addCustomFieldSetting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.addCustomFieldSettingForProjectParams,
    query: ProjectsModel.addCustomFieldSettingForProjectQuery,
    body: ProjectsModel.addCustomFieldSettingForProjectBody,
    response: {
      200: ProjectsModel.addCustomFieldSettingForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Add a custom field to a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCustom fields are associated with projects by way of custom field settings.  This method creates a setting for the project.',
      operationId: 'addCustomFieldSettingForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .post('/projects/:project_gid/removeCustomFieldSetting', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.removeCustomFieldSettingForProjectParams,
    query: ProjectsModel.removeCustomFieldSettingForProjectQuery,
    body: ProjectsModel.removeCustomFieldSettingForProjectBody,
    response: {
      200: ProjectsModel.removeCustomFieldSettingForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove a custom field from a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nRemoves a custom field setting from a project.',
      operationId: 'removeCustomFieldSettingForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .get('/projects/:project_gid/task_counts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getTaskCountsForProjectParams,
    query: ProjectsModel.getTaskCountsForProjectQuery,
    response: {
      200: ProjectsModel.getTaskCountsForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get task count of a project',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>team</code></td>\n    <td><code>teams:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n</table>\n\nGet an object that holds task count fields. **All fields are excluded by default**. You must [opt in](/docs/inputoutput-options) using `opt_fields` to get any information from this endpoint.\n\nThis endpoint has an additional [rate limit](/docs/rate-limits) and each field counts especially high against our [cost limits](/docs/rate-limits#cost-limits).\n\nMilestones are just tasks, so they are included in the `num_tasks`, `num_incomplete_tasks`, and `num_completed_tasks` counts.',
      operationId: 'getTaskCountsForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    },
  })
  .post('/projects/:project_gid/addMembers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.addMembersForProjectParams,
    query: ProjectsModel.addMembersForProjectQuery,
    body: ProjectsModel.addMembersForProjectBody,
    response: {
      200: ProjectsModel.addMembersForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Add users to a project',
      description:
        'Adds the specified list of users as members of the project. Note that a user being added as a member may also be added as a *follower* as a result of this operation. This is because the user\'s default notification settings (i.e., in the "Notifications" tab of "My Profile Settings") will override this endpoint\'s default behavior of setting "Tasks added" notifications to `false`.\nReturns the updated project record.',
      operationId: 'addMembersForProject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/projects/:project_gid/removeMembers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.removeMembersForProjectParams,
    query: ProjectsModel.removeMembersForProjectQuery,
    body: ProjectsModel.removeMembersForProjectBody,
    response: {
      200: ProjectsModel.removeMembersForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove users from a project',
      description:
        'Removes the specified list of users from members of the project.\nReturns the updated project record.',
      operationId: 'removeMembersForProject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/projects/:project_gid/addFollowers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.addFollowersForProjectParams,
    query: ProjectsModel.addFollowersForProjectQuery,
    body: ProjectsModel.addFollowersForProjectBody,
    response: {
      200: ProjectsModel.addFollowersForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Add followers to a project',
      description:
        'Adds the specified list of users as followers to the project. Followers are a subset of members who have opted in to receive "tasks added" notifications for a project. Therefore, if the users are not already members of the project, they will also become members as a result of this operation.\nReturns the updated project record.',
      operationId: 'addFollowersForProject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/projects/:project_gid/removeFollowers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.removeFollowersForProjectParams,
    query: ProjectsModel.removeFollowersForProjectQuery,
    body: ProjectsModel.removeFollowersForProjectBody,
    response: {
      200: ProjectsModel.removeFollowersForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove followers from a project',
      description:
        'Removes the specified list of users from following the project, this will not affect project membership status.\nReturns the updated project record.',
      operationId: 'removeFollowersForProject',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/projects/:project_gid/saveAsTemplate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.projectSaveAsTemplateParams,
    query: ProjectsModel.projectSaveAsTemplateQuery,
    body: ProjectsModel.projectSaveAsTemplateBody,
    response: {
      201: ProjectsModel.projectSaveAsTemplateResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a project template from a project',
      description:
        'Creates and returns a job that will asynchronously handle the project template creation.',
      operationId: 'projectSaveAsTemplate',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/projects/:project_gid/rollup', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.rollupProjectParams,
    query: ProjectsModel.rollupProjectQuery,
    response: {
      201: ProjectsModel.rollupProjectResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Roll up subtask dates for a project',
      description:
        "<b>Required scope: </b><code>projects:write</code>\n\nCreates and returns a job that will asynchronously roll up subtask dates for tasks in the project with the given `project_gid` whose descendant dates fall outside their current date range. Each parent task's start and due dates are reconciled to cover its descendants' date range.",
      operationId: 'rollupProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .get('/projects/:project_gid/sections', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getSectionsForProjectParams,
    query: ProjectsModel.getSectionsForProjectQuery,
    response: {
      200: ProjectsModel.getSectionsForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sections'],
      summary: 'Get sections in a project',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns the compact records for all sections in the specified project.',
      operationId: 'getSectionsForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    },
  })
  .post('/projects/:project_gid/sections', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createSectionForProjectParams,
    query: ProjectsModel.createSectionForProjectQuery,
    body: ProjectsModel.createSectionForProjectBody,
    response: {
      201: ProjectsModel.createSectionForProjectResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sections'],
      summary: 'Create a section in a project',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nCreates a new section in a project.\nReturns the full record of the newly created section.',
      operationId: 'createSectionForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .post('/projects/:project_gid/sections/insert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.insertSectionForProjectParams,
    query: ProjectsModel.insertSectionForProjectQuery,
    body: ProjectsModel.insertSectionForProjectBody,
    response: {
      200: ProjectsModel.insertSectionForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sections'],
      summary: 'Move or Insert sections',
      description:
        '<b>Required scope: </b><code>projects:write</code>\n\nMove sections relative to each other. One of\n`before_section` or `after_section` is required.\n\nSections cannot be moved between projects.\n\nReturns an empty data block.',
      operationId: 'insertSectionForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:write'] }],
    },
  })
  .get('/projects/:project_gid/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getTasksForProjectParams,
    query: ProjectsModel.getTasksForProjectQuery,
    response: {
      200: ProjectsModel.getTasksForProjectResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get tasks from a project',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for all tasks within the given project, ordered by their priority within the project. Tasks can exist in more than one project at a time.',
      operationId: 'getTasksForProject',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
