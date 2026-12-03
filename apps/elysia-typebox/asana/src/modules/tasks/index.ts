import { Elysia } from 'elysia'
import {
  AsanaNamedResourceSchema,
  AsanaResourceSchema,
  CreateTimeTrackingEntryRequestSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldResponseSchema,
  CustomTypeCompactSchema,
  CustomTypeStatusOptionCompactSchema,
  DependencyTypeRequestSchema,
  EffectiveTaskMembershipSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  GraphExportCompactSchema,
  JobCompactSchema,
  LikeSchema,
  ModifyDependenciesRequestSchema,
  ModifyDependentsRequestSchema,
  NextPageSchema,
  PortfolioCompactSchema,
  PreviewSchema,
  ProjectCompactSchema,
  ProjectTemplateCompactSchema,
  ReactionSummaryItemCompactSchema,
  ResourceExportCompactSchema,
  SectionCompactSchema,
  StoryBaseSchema,
  StoryCompactSchema,
  StoryResponseSchema,
  StoryResponseDatesSchema,
  TagCompactSchema,
  TaskAddFollowersRequestSchema,
  TaskAddProjectRequestSchema,
  TaskAddTagRequestSchema,
  TaskBaseSchema,
  TaskCompactSchema,
  TaskCreateRequestSchema,
  TaskDuplicateRequestSchema,
  TaskMembershipSchema,
  TaskRemoveFollowersRequestSchema,
  TaskRemoveProjectRequestSchema,
  TaskRemoveTagRequestSchema,
  TaskRequestBaseSchema,
  TaskResponseSchema,
  TaskSetParentRequestSchema,
  TaskStoryCreateRequestSchema,
  TaskUpdateRequestSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingEntryBaseSchema,
  TimeTrackingEntryCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    AsanaNamedResource: AsanaNamedResourceSchema,
    AsanaResource: AsanaResourceSchema,
    CreateTimeTrackingEntryRequest: CreateTimeTrackingEntryRequestSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    CustomTypeCompact: CustomTypeCompactSchema,
    CustomTypeStatusOptionCompact: CustomTypeStatusOptionCompactSchema,
    DependencyTypeRequest: DependencyTypeRequestSchema,
    EffectiveTaskMembership: EffectiveTaskMembershipSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    GraphExportCompact: GraphExportCompactSchema,
    JobCompact: JobCompactSchema,
    Like: LikeSchema,
    ModifyDependenciesRequest: ModifyDependenciesRequestSchema,
    ModifyDependentsRequest: ModifyDependentsRequestSchema,
    NextPage: NextPageSchema,
    PortfolioCompact: PortfolioCompactSchema,
    Preview: PreviewSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
    ReactionSummaryItemCompact: ReactionSummaryItemCompactSchema,
    ResourceExportCompact: ResourceExportCompactSchema,
    SectionCompact: SectionCompactSchema,
    StoryBase: StoryBaseSchema,
    StoryCompact: StoryCompactSchema,
    StoryResponse: StoryResponseSchema,
    StoryResponseDates: StoryResponseDatesSchema,
    TagCompact: TagCompactSchema,
    TaskAddFollowersRequest: TaskAddFollowersRequestSchema,
    TaskAddProjectRequest: TaskAddProjectRequestSchema,
    TaskAddTagRequest: TaskAddTagRequestSchema,
    TaskBase: TaskBaseSchema,
    TaskCompact: TaskCompactSchema,
    TaskCreateRequest: TaskCreateRequestSchema,
    TaskDuplicateRequest: TaskDuplicateRequestSchema,
    TaskMembership: TaskMembershipSchema,
    TaskRemoveFollowersRequest: TaskRemoveFollowersRequestSchema,
    TaskRemoveProjectRequest: TaskRemoveProjectRequestSchema,
    TaskRemoveTagRequest: TaskRemoveTagRequestSchema,
    TaskRequestBase: TaskRequestBaseSchema,
    TaskResponse: TaskResponseSchema,
    TaskSetParentRequest: TaskSetParentRequestSchema,
    TaskStoryCreateRequest: TaskStoryCreateRequestSchema,
    TaskUpdateRequest: TaskUpdateRequestSchema,
    TimeTrackingCategoryCompact: TimeTrackingCategoryCompactSchema,
    TimeTrackingEntryBase: TimeTrackingEntryBaseSchema,
    TimeTrackingEntryCompact: TimeTrackingEntryCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/tasks/:task_gid/projects', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getProjectsForTaskParams,
    query: TasksModel.getProjectsForTaskQuery,
    response: {
      200: TasksModel.getProjectsForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get projects a task is in',
      description:
        '<b>Required scope: </b><code>projects:read</code>\n\nReturns a compact representation of all of the projects the task is in.',
      operationId: 'getProjectsForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['projects:read'] }],
    },
  })
  .get('/tasks/:task_gid/stories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getStoriesForTaskParams,
    query: TasksModel.getStoriesForTaskQuery,
    response: {
      200: TasksModel.getStoriesForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Get stories from a task',
      description:
        '<b>Required scope: </b><code>stories:read</code>\n\nReturns the compact records for all stories on the task.',
      operationId: 'getStoriesForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:read'] }],
    },
  })
  .post('/tasks/:task_gid/stories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.createStoryForTaskParams,
    query: TasksModel.createStoryForTaskQuery,
    body: TasksModel.createStoryForTaskBody,
    response: {
      201: TasksModel.createStoryForTaskResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Create a story on a task',
      description:
        "<b>Required scope: </b><code>stories:write</code>\n\nAdds a story to a task. This endpoint currently only allows for comment\nstories to be created. The comment will be authored by the currently\nauthenticated user, and timestamped when the server receives the request.\n\nOmit `parent_comment` to create a top-level comment. To create a threaded\nreply, pass the top-level comment's `comment_gid`, not its story `gid`.\nRetrieve it with `GET /stories/{story_gid}?opt_fields=comment_gid` or\n`GET /tasks/{task_gid}/stories?opt_fields=comment_gid,text,anchor_gid`.\nThe parent must belong to this task and must not itself be a reply.\nA top-level comment's `anchor_gid` is the task GID; a reply's `anchor_gid`\nis its parent comment's envelope GID.\n\nReturns the full record for the new story added to the task.",
      operationId: 'createStoryForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:write'] }],
    },
  })
  .get('/tasks/:task_gid/tags', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getTagsForTaskParams,
    query: TasksModel.getTagsForTaskQuery,
    response: {
      200: TasksModel.getTagsForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tags'],
      summary: "Get a task's tags",
      description:
        '<b>Required scope: </b><code>tags:read</code>\n\nGet a compact representation of all of the tags the task has.',
      operationId: 'getTagsForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:read'] }],
    },
  })
  .get('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.getTasksQuery,
    response: {
      200: TasksModel.getTasksResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get multiple tasks',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for some filtered set of tasks. Use one or more of the parameters provided to filter the tasks returned. You must specify a `project` or `tag` if you do not specify `assignee` and `workspace`.\n\nFor more complex task retrieval, use [workspaces/{workspace_gid}/tasks/search](/reference/searchtasksforworkspace).',
      operationId: 'getTasks',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
  .post('/tasks', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TasksModel.createTaskQuery,
    body: TasksModel.createTaskBody,
    response: {
      201: TasksModel.createTaskResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Create a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nCreating a new task is as easy as POSTing to the `/tasks` endpoint with a\ndata block containing the fields you’d like to set on the task. Any\nunspecified fields will take on default values.\n\nEvery task is required to be created in a specific workspace, and this\nworkspace cannot be changed once set. The workspace need not be set\nexplicitly if you specify `projects` or a `parent` task instead.',
      operationId: 'createTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .get('/tasks/:task_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getTaskParams,
    query: TasksModel.getTaskQuery,
    response: {
      200: TasksModel.getTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get a task',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>effective_memberships</code></td>\n    <td><code>projects:read</code>, <code>project_sections:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>custom_type_status_option</code></td>\n    <td><code>custom_types:read</code></td>\n  </tr>\n  <tr>\n    <td><code>actual_time_minutes</code></td>\n    <td><code>time_tracking_entries:read</code></td>\n  </tr>\n</table>\n\nReturns the complete task record for a single task.',
      operationId: 'getTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
  .put('/tasks/:task_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.updateTaskParams,
    query: TasksModel.updateTaskQuery,
    body: TasksModel.updateTaskBody,
    response: {
      200: TasksModel.updateTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Update a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nA specific, existing task can be updated by making a PUT request on the\nURL for that task. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated task record.',
      operationId: 'updateTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .delete('/tasks/:task_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.deleteTaskParams,
    query: TasksModel.deleteTaskQuery,
    response: {
      200: TasksModel.deleteTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Delete a task',
      description:
        '<b>Required scope: </b><code>tasks:delete</code>\n\nA specific, existing task can be deleted by making a DELETE request on\nthe URL for that task. Deleted tasks go into the “trash” of the user\nmaking the delete request. Tasks can be recovered from the trash within a\nperiod of 30 days; afterward they are completely removed from the system.\n\nReturns an empty data record.',
      operationId: 'deleteTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:delete'] }],
    },
  })
  .post('/tasks/:task_gid/duplicate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.duplicateTaskParams,
    query: TasksModel.duplicateTaskQuery,
    body: TasksModel.duplicateTaskBody,
    response: {
      201: TasksModel.duplicateTaskResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Duplicate a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nCreates and returns a job that will asynchronously handle the duplication.',
      operationId: 'duplicateTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .get('/tasks/:task_gid/subtasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getSubtasksForTaskParams,
    query: TasksModel.getSubtasksForTaskQuery,
    response: {
      200: TasksModel.getSubtasksForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get subtasks from a task',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns a compact representation of all of the subtasks of a task.',
      operationId: 'getSubtasksForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
  .post('/tasks/:task_gid/subtasks', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.createSubtaskForTaskParams,
    query: TasksModel.createSubtaskForTaskQuery,
    body: TasksModel.createSubtaskForTaskBody,
    response: {
      201: TasksModel.createSubtaskForTaskResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Create a subtask',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nCreates a new subtask and adds it to the parent task. Returns the full record for the newly created subtask.',
      operationId: 'createSubtaskForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/setParent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.setParentForTaskParams,
    query: TasksModel.setParentForTaskQuery,
    body: TasksModel.setParentForTaskBody,
    response: {
      200: TasksModel.setParentForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Set the parent of a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nUpdates the parent of a given task. This endpoint can be used to make a task a subtask of another task, or to remove its existing parent.\nWhen using `insert_before` and `insert_after`, at most one of those two options can be specified, and they must already be subtasks of the parent.\nReturns the complete, updated record of the affected [task](/reference/tasks#/task).',
      operationId: 'setParentForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .get('/tasks/:task_gid/dependencies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getDependenciesForTaskParams,
    query: TasksModel.getDependenciesForTaskQuery,
    response: {
      200: TasksModel.getDependenciesForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get dependencies from a task',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact representations of all of the dependencies of a task.',
      operationId: 'getDependenciesForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
  .post('/tasks/:task_gid/addDependencies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.addDependenciesForTaskParams,
    query: TasksModel.addDependenciesForTaskQuery,
    body: TasksModel.addDependenciesForTaskBody,
    response: {
      200: TasksModel.addDependenciesForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Set dependencies for a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nMarks a set of tasks as dependencies of this task, if they are not already dependencies. *A task can have at most 30 dependents and dependencies combined*.',
      operationId: 'addDependenciesForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/removeDependencies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.removeDependenciesForTaskParams,
    query: TasksModel.removeDependenciesForTaskQuery,
    body: TasksModel.removeDependenciesForTaskBody,
    response: {
      200: TasksModel.removeDependenciesForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Unlink dependencies from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nUnlinks a set of dependencies from this task.',
      operationId: 'removeDependenciesForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .get('/tasks/:task_gid/dependents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getDependentsForTaskParams,
    query: TasksModel.getDependentsForTaskQuery,
    response: {
      200: TasksModel.getDependentsForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get dependents from a task',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact representations of all of the dependents of a task.',
      operationId: 'getDependentsForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
  .post('/tasks/:task_gid/addDependents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.addDependentsForTaskParams,
    query: TasksModel.addDependentsForTaskQuery,
    body: TasksModel.addDependentsForTaskBody,
    response: {
      200: TasksModel.addDependentsForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Set dependents for a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nMarks a set of tasks as dependents of this task, if they are not already dependents. *A task can have at most 30 dependents and dependencies combined*.',
      operationId: 'addDependentsForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/removeDependents', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.removeDependentsForTaskParams,
    query: TasksModel.removeDependentsForTaskQuery,
    body: TasksModel.removeDependentsForTaskBody,
    response: {
      200: TasksModel.removeDependentsForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Unlink dependents from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nUnlinks a set of dependents from this task.',
      operationId: 'removeDependentsForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/addProject', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.addProjectForTaskParams,
    query: TasksModel.addProjectForTaskQuery,
    body: TasksModel.addProjectForTaskBody,
    response: {
      200: TasksModel.addProjectForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Add a project to a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdds the task to the specified project, in the optional location\nspecified. If no location arguments are given, the task will be added to\nthe end of the project.\n\n`addProject` can also be used to reorder a task within a project or\nsection that already contains it.\n\n**Positioning the task:**\n- Use `insert_before` or `insert_after` with a task ID to position relative to another task\n- Use `section` alone to add the task to the end of a section\n- Use `section` with `insert_after: null` to add to the **beginning** of a section\n- Use `section` with `insert_before: null` to add to the **end** of a section\n- Use `section` with `insert_before` or `insert_after` (non-null) to position relative to a task within that section. The anchor task must be in the specified section.\n\nAt most one of `insert_before` or `insert_after` should be specified (both cannot be used together).\n\nA task can have at most 20 projects multi-homed to it.\n\nReturns an empty data block.',
      operationId: 'addProjectForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/removeProject', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.removeProjectForTaskParams,
    query: TasksModel.removeProjectForTaskQuery,
    body: TasksModel.removeProjectForTaskBody,
    response: {
      200: TasksModel.removeProjectForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Remove a project from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves the task from the specified project. The task will still exist in\nthe system, but it will not be in the project anymore.\n\nReturns an empty data block.',
      operationId: 'removeProjectForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/addTag', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.addTagForTaskParams,
    query: TasksModel.addTagForTaskQuery,
    body: TasksModel.addTagForTaskBody,
    response: {
      200: TasksModel.addTagForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Add a tag to a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdds a tag to a task. Returns an empty data block.',
      operationId: 'addTagForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/removeTag', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.removeTagForTaskParams,
    query: TasksModel.removeTagForTaskQuery,
    body: TasksModel.removeTagForTaskBody,
    response: {
      200: TasksModel.removeTagForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Remove a tag from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves a tag from a task. Returns an empty data block.',
      operationId: 'removeTagForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/addFollowers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.addFollowersForTaskParams,
    query: TasksModel.addFollowersForTaskQuery,
    body: TasksModel.addFollowersForTaskBody,
    response: {
      200: TasksModel.addFollowersForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Add followers to a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nAdds followers to a task. Returns an empty data block.\nEach task can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated task record, described above.',
      operationId: 'addFollowersForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/removeFollowers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.removeFollowerForTaskParams,
    query: TasksModel.removeFollowerForTaskQuery,
    body: TasksModel.removeFollowerForTaskBody,
    response: {
      200: TasksModel.removeFollowerForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Remove followers from a task',
      description:
        '<b>Required scope: </b><code>tasks:write</code>\n\nRemoves each of the specified followers from the task if they are following. Returns the complete, updated record for the affected task.',
      operationId: 'removeFollowerForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .post('/tasks/:task_gid/rollup', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.rollupTaskParams,
    query: TasksModel.rollupTaskQuery,
    response: {
      201: TasksModel.rollupTaskResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Roll up subtask dates for a task',
      description:
        "<b>Required scope: </b><code>tasks:write</code>\n\nCreates and returns a job that will asynchronously roll up the subtask dates for the subtask tree rooted at the task with the given `task_gid`. Each parent task's start and due dates are reconciled to cover its descendants' date range.",
      operationId: 'rollupTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:write'] }],
    },
  })
  .get('/tasks/:task_gid/time_tracking_entries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getTimeTrackingEntriesForTaskParams,
    query: TasksModel.getTimeTrackingEntriesForTaskQuery,
    response: {
      200: TasksModel.getTimeTrackingEntriesForTaskResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking entries'],
      summary: 'Get time tracking entries for a task',
      description:
        '<b>Required scope: </b><code>time_tracking_entries:read</code>\n\nReturns time tracking entries for a given task.',
      operationId: 'getTimeTrackingEntriesForTask',
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_entries:read'] }],
    },
  })
  .post('/tasks/:task_gid/time_tracking_entries', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.createTimeTrackingEntryParams,
    query: TasksModel.createTimeTrackingEntryQuery,
    body: TasksModel.createTimeTrackingEntryBody,
    response: {
      201: TasksModel.createTimeTrackingEntryResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking entries'],
      summary: 'Create a time tracking entry',
      description:
        "Creates a time tracking entry on a given task.\n\nReturns the record of the newly created time tracking entry.\n\n#### Access requirements\n\nAccess to this endpoint has two levels:\n\n- **Endpoint access** requires time tracking to be available through the domain's plan\nor add-ons. A request from a domain without time tracking access returns a\n`402 Payment Required` error for every request to this endpoint.\n\n- **Field access** for some request fields requires the Timesheets and Budgets add-on.\nFields with this requirement are noted in the request schema. Including one of these\nfields without the add-on returns a `402 Payment Required` error, even when the rest of\nthe request is valid.\n\nBecause the field-level requirement is separate, the same endpoint may return `201` or\n`402` for the same domain depending on which fields are sent: a request that only uses\nfields available with endpoint access succeeds on any domain that meets the endpoint\nrequirement, while a request that includes a field requiring the add-on also requires\nthe add-on.",
      operationId: 'createTimeTrackingEntry',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
