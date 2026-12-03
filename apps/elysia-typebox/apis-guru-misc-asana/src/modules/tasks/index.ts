import { Elysia } from 'elysia'
import {
  AsanaResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  JobCompactSchema,
  LikeSchema,
  ModifyDependenciesRequestSchema,
  ModifyDependentsRequestSchema,
  PreviewSchema,
  ProjectCompactSchema,
  ProjectTemplateCompactSchema,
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
  TaskDuplicateRequestSchema,
  TaskRemoveFollowersRequestSchema,
  TaskRemoveProjectRequestSchema,
  TaskRemoveTagRequestSchema,
  TaskRequestSchema,
  TaskResponseSchema,
  TaskSetParentRequestSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    AsanaResource: AsanaResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    JobCompact: JobCompactSchema,
    Like: LikeSchema,
    ModifyDependenciesRequest: ModifyDependenciesRequestSchema,
    ModifyDependentsRequest: ModifyDependentsRequestSchema,
    Preview: PreviewSchema,
    ProjectCompact: ProjectCompactSchema,
    ProjectTemplateCompact: ProjectTemplateCompactSchema,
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
    TaskDuplicateRequest: TaskDuplicateRequestSchema,
    TaskRemoveFollowersRequest: TaskRemoveFollowersRequestSchema,
    TaskRemoveProjectRequest: TaskRemoveProjectRequestSchema,
    TaskRemoveTagRequest: TaskRemoveTagRequestSchema,
    TaskRequest: TaskRequestSchema,
    TaskResponse: TaskResponseSchema,
    TaskSetParentRequest: TaskSetParentRequestSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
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
        'Returns the compact task records for some filtered set of tasks. Use one or more of the parameters provided to filter the tasks returned. You must specify a `project` or `tag` if you do not specify `assignee` and `workspace`.\n\nFor more complex task retrieval, use [workspaces/{workspace_gid}/tasks/search](/docs/search-tasks-in-a-workspace).',
      operationId: 'getTasks',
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
        'Creating a new task is as easy as POSTing to the `/tasks` endpoint with a\ndata block containing the fields you’d like to set on the task. Any\nunspecified fields will take on default values.\n\nEvery task is required to be created in a specific workspace, and this\nworkspace cannot be changed once set. The workspace need not be set\nexplicitly if you specify `projects` or a `parent` task instead.',
      operationId: 'createTask',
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
      description: 'Returns the complete task record for a single task.',
      operationId: 'getTask',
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
        'A specific, existing task can be updated by making a PUT request on the\nURL for that task. Only the fields provided in the `data` block will be\nupdated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated task record.',
      operationId: 'updateTask',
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
        'A specific, existing task can be deleted by making a DELETE request on\nthe URL for that task. Deleted tasks go into the “trash” of the user\nmaking the delete request. Tasks can be recovered from the trash within a\nperiod of 30 days; afterward they are completely removed from the system.\n\nReturns an empty data record.',
      operationId: 'deleteTask',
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
        'Marks a set of tasks as dependencies of this task, if they are not already dependencies. *A task can have at most 30 dependents and dependencies combined*.',
      operationId: 'addDependenciesForTask',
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
        'Marks a set of tasks as dependents of this task, if they are not already dependents. *A task can have at most 30 dependents and dependencies combined*.',
      operationId: 'addDependentsForTask',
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
        'Adds followers to a task. Returns an empty data block.\nEach task can be associated with zero or more followers in the system.\nRequests to add/remove followers, if successful, will return the complete updated task record, described above.',
      operationId: 'addFollowersForTask',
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
        'Adds the task to the specified project, in the optional location\nspecified. If no location arguments are given, the task will be added to\nthe end of the project.\n\n`addProject` can also be used to reorder a task within a project or\nsection that already contains it.\n\nAt most one of `insert_before`, `insert_after`, or `section` should be\nspecified. Inserting into a section in an non-order-dependent way can be\ndone by specifying section, otherwise, to insert within a section in a\nparticular place, specify `insert_before` or `insert_after` and a task\nwithin the section to anchor the position of this task.\n\nReturns an empty data block.',
      operationId: 'addProjectForTask',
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
      description: 'Adds a tag to a task. Returns an empty data block.',
      operationId: 'addTagForTask',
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
      description: 'Returns the compact representations of all of the dependencies of a task.',
      operationId: 'getDependenciesForTask',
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
      description: 'Returns the compact representations of all of the dependents of a task.',
      operationId: 'getDependentsForTask',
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
      description: 'Creates and returns a job that will asynchronously handle the duplication.',
      operationId: 'duplicateTask',
    },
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
      description: 'Returns a compact representation of all of the projects the task is in.',
      operationId: 'getProjectsForTask',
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
      description: 'Unlinks a set of dependencies from this task.',
      operationId: 'removeDependenciesForTask',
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
      description: 'Unlinks a set of dependents from this task.',
      operationId: 'removeDependentsForTask',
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
        'Removes each of the specified followers from the task if they are following. Returns the complete, updated record for the affected task.',
      operationId: 'removeFollowerForTask',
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
        'Removes the task from the specified project. The task will still exist in\nthe system, but it will not be in the project anymore.\n\nReturns an empty data block.',
      operationId: 'removeProjectForTask',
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
      description: 'Removes a tag from a task. Returns an empty data block.',
      operationId: 'removeTagForTask',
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
        'parent, or no parent task at all. Returns an empty data block. When using `insert_before` and `insert_after`, at most one of those two options can be specified, and they must already be subtasks of the parent.',
      operationId: 'setParentForTask',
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
      description: 'Returns the compact records for all stories on the task.',
      operationId: 'getStoriesForTask',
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
        'Adds a story to a task. This endpoint currently only allows for comment\nstories to be created. The comment will be authored by the currently\nauthenticated user, and timestamped when the server receives the request.\n\nReturns the full record for the new story added to the task.',
      operationId: 'createStoryForTask',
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
      description: 'Returns a compact representation of all of the subtasks of a task.',
      operationId: 'getSubtasksForTask',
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
        'Creates a new subtask and adds it to the parent task. Returns the full record for the newly created subtask.',
      operationId: 'createSubtaskForTask',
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
      description: 'Get a compact representation of all of the tags the task has.',
      operationId: 'getTagsForTask',
    },
  })
