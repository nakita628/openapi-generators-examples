import { Elysia } from 'elysia'
import {
  AddCustomFieldSettingRequestSchema,
  AddFollowersRequestSchema,
  AddMembersRequestSchema,
  AsanaResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldResponseSchema,
  CustomFieldSettingCompactSchema,
  CustomFieldSettingResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  JobCompactSchema,
  ProjectBaseSchema,
  ProjectBriefBaseSchema,
  ProjectBriefCompactSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
  ProjectCompactSchema,
  ProjectDuplicateRequestSchema,
  ProjectMembershipCompactSchema,
  ProjectRequestSchema,
  ProjectResponseSchema,
  ProjectSaveAsTemplateRequestSchema,
  ProjectSectionInsertRequestSchema,
  ProjectStatusBaseSchema,
  ProjectStatusCompactSchema,
  ProjectStatusResponseSchema,
  ProjectTemplateCompactSchema,
  RemoveCustomFieldSettingRequestSchema,
  RemoveFollowersRequestSchema,
  RemoveMembersRequestSchema,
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
    AsanaResource: AsanaResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    CustomFieldSettingCompact: CustomFieldSettingCompactSchema,
    CustomFieldSettingResponse: CustomFieldSettingResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    JobCompact: JobCompactSchema,
    ProjectBase: ProjectBaseSchema,
    ProjectBriefBase: ProjectBriefBaseSchema,
    ProjectBriefCompact: ProjectBriefCompactSchema,
    ProjectBriefRequest: ProjectBriefRequestSchema,
    ProjectBriefResponse: ProjectBriefResponseSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectDuplicateRequest: ProjectDuplicateRequestSchema,
    ProjectMembershipCompact: ProjectMembershipCompactSchema,
    ProjectRequest: ProjectRequestSchema,
    ProjectResponse: ProjectResponseSchema,
    ProjectSaveAsTemplateRequest: ProjectSaveAsTemplateRequestSchema,
    ProjectSectionInsertRequest: ProjectSectionInsertRequestSchema,
    ProjectStatusBase: ProjectStatusBaseSchema,
    ProjectStatusCompact: ProjectStatusCompactSchema,
    ProjectStatusResponse: ProjectStatusResponseSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    RemoveCustomFieldSettingRequest: RemoveCustomFieldSettingRequestSchema,
    RemoveFollowersRequest: RemoveFollowersRequestSchema,
    RemoveMembersRequest: RemoveMembersRequestSchema,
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
        'Returns the compact project records for some filtered set of projects. Use one or more of the parameters provided to filter the projects returned.\n*Note: This endpoint may timeout for large domains. Try filtering by team!*',
      operationId: 'getProjects',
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
        'Create a new project in a workspace or team.\n\nEvery project is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe `workspace` parameter regardless of whether or not it is an\norganization.\n\nIf the workspace for your project is an organization, you must also\nsupply a `team` to share the project with.\n\nReturns the full record of the newly created project.',
      operationId: 'createProject',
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
      description: 'Returns the complete project record for a single project.',
      operationId: 'getProject',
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
        'A specific, existing project can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated project record.',
      operationId: 'updateProject',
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
        'A specific, existing project can be deleted by making a DELETE request on\nthe URL for that project.\n\nReturns an empty data record.',
      operationId: 'deleteProject',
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
        'Custom fields are associated with projects by way of custom field settings.  This method creates a setting for the project.',
      operationId: 'addCustomFieldSettingForProject',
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
        'Adds the specified list of users as members of the project. Note that a user being added as a member may also be added as a *follower* as a result of this operation. This is because the user\'s default notification settings (i.e., in the "Notifcations" tab of "My Profile Settings") will override this endpoint\'s default behavior of setting "Tasks added" notifications to `false`.\nReturns the updated project record.',
      operationId: 'addMembersForProject',
    },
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
        'Returns a list of all of the custom fields settings on a project, in compact form. Note that, as in all queries to collections which return compact representation, `opt_fields` can be used to include more data than is returned in the compact representation. See the [getting started guide on input/output options](https://developers.asana.com/docs/#input-output-options) for more information.',
      operationId: 'getCustomFieldSettingsForProject',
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
      description: 'Creates and returns a job that will asynchronously handle the duplication.',
      operationId: 'duplicateProject',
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
      description: 'Removes a custom field setting from a project.',
      operationId: 'removeCustomFieldSettingForProject',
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
        "Creates and returns a job that will asynchronously handle the project template creation. Note that\nwhile the resulting project template can be accessed with the API, it won't be visible in the Asana\nUI until Project Templates 2.0 is launched in the app. See more in [this forum post](https://forum.asana.com/t/a-new-api-for-project-templates/156432).",
      operationId: 'projectSaveAsTemplate',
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
      description: 'Returns the compact records for all sections in the specified project.',
      operationId: 'getSectionsForProject',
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
        'Creates a new section in a project.\nReturns the full record of the newly created section.',
      operationId: 'createSectionForProject',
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
        'Move sections relative to each other. One of\n`before_section` or `after_section` is required.\n\nSections cannot be moved between projects.\n\nReturns an empty data block.',
      operationId: 'insertSectionForProject',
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
        'Get an object that holds task count fields. **All fields are excluded by default**. You must [opt in](/docs/input-output-options) using `opt_fields` to get any information from this endpoint.\n\nThis endpoint has an additional [rate limit](/docs/standard-rate-limits) and each field counts especially high against our [cost limits](/docs/cost-limits).\n\nMilestones are just tasks, so they are included in the `num_tasks`, `num_incomplete_tasks`, and `num_completed_tasks` counts.',
      operationId: 'getTaskCountsForProject',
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
        'Returns the compact task records for all tasks within the given project, ordered by their priority within the project. Tasks can exist in more than one project at a time.',
      operationId: 'getTasksForProject',
    },
  })
