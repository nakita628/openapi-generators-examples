import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  ChargeTypeSchema,
  CurrencyCodeSchema,
  ErrorSchema,
  PaginationSchema,
  ProjectSchema,
  ProjectCreateOrUpdateSchema,
  ProjectPatchSchema,
  ProjectStatusSchema,
  ProjectsSchema,
  TaskSchema,
  TaskCreateOrUpdateSchema,
  TasksSchema,
  TimeEntriesSchema,
  TimeEntrySchema,
  TimeEntryCreateOrUpdateSchema,
} from '../../components/schemas'
import { ProjectsModel } from './model'

export const projects = new Elysia()
  .model({
    Amount: AmountSchema,
    ChargeType: ChargeTypeSchema,
    CurrencyCode: CurrencyCodeSchema,
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Project: ProjectSchema,
    ProjectCreateOrUpdate: ProjectCreateOrUpdateSchema,
    ProjectPatch: ProjectPatchSchema,
    ProjectStatus: ProjectStatusSchema,
    Projects: ProjectsSchema,
    Task: TaskSchema,
    TaskCreateOrUpdate: TaskCreateOrUpdateSchema,
    Tasks: TasksSchema,
    TimeEntries: TimeEntriesSchema,
    TimeEntry: TimeEntrySchema,
    TimeEntryCreateOrUpdate: TimeEntryCreateOrUpdateSchema,
  })
  .get('/Projects', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ProjectsModel.getProjectsQuery,
    headers: ProjectsModel.getProjectsHeaders,
    response: { 200: 'Projects', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Retrieves all projects',
      description: 'Allows you to retrieve, create and update projects.',
      operationId: 'getProjects',
      security: [{ OAuth2: ['projects', 'projects.read'] }],
    },
  })
  .post('/Projects', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ProjectsModel.createProjectHeaders,
    body: 'ProjectCreateOrUpdate',
    response: { 201: 'Project', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Create one or more new projects',
      operationId: 'createProject',
      security: [{ OAuth2: ['projects'] }],
    },
  })
  .get('/Projects/:projectId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getProjectParams,
    headers: ProjectsModel.getProjectHeaders,
    response: { 200: 'Project', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Retrieves a single project',
      description: 'Allows you to retrieve a specific project using the projectId',
      operationId: 'getProject',
      security: [{ OAuth2: ['projects', 'projects.read'] }],
    },
  })
  .put('/Projects/:projectId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateProjectParams,
    headers: ProjectsModel.updateProjectHeaders,
    body: 'ProjectCreateOrUpdate',
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Updates a specific project',
      description: 'Allows you to update a specific projects.',
      operationId: 'updateProject',
      security: [{ OAuth2: ['projects'] }],
    },
  })
  .patch('/Projects/:projectId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.patchProjectParams,
    headers: ProjectsModel.patchProjectHeaders,
    body: 'ProjectPatch',
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'creates a project for the specified contact',
      description: 'Allows you to update a specific projects.',
      operationId: 'patchProject',
      security: [{ OAuth2: ['projects'] }],
    },
  })
  .get('/Projects/:projectId/Tasks', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getTasksParams,
    query: ProjectsModel.getTasksQuery,
    headers: ProjectsModel.getTasksHeaders,
    response: { 200: 'Tasks', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Retrieves all project tasks',
      description: 'Allows you to retrieve a specific project',
      operationId: 'getTasks',
      security: [{ OAuth2: ['projects', 'projects.read'] }],
    },
  })
  .post('/Projects/:projectId/Tasks', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createTaskParams,
    headers: ProjectsModel.createTaskHeaders,
    body: 'TaskCreateOrUpdate',
    response: { 201: 'Task', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Allows you to create a task',
      description: 'Allows you to create a specific task',
      operationId: 'createTask',
      security: [{ OAuth2: ['projects'] }],
    },
  })
  .get('/Projects/:projectId/Tasks/:taskId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getTaskParams,
    headers: ProjectsModel.getTaskHeaders,
    response: { 200: 'Task', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Retrieves a single project task',
      description: 'Allows you to retrieve a specific project',
      operationId: 'getTask',
      security: [{ OAuth2: ['projects', 'projects.read'] }],
    },
  })
  .put('/Projects/:projectId/Tasks/:taskId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateTaskParams,
    headers: ProjectsModel.updateTaskHeaders,
    body: 'TaskCreateOrUpdate',
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Allows you to update a task',
      description: 'Allows you to update a specific task',
      operationId: 'updateTask',
      security: [{ OAuth2: ['projects'] }],
    },
  })
  .delete('/Projects/:projectId/Tasks/:taskId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteTaskParams,
    headers: ProjectsModel.deleteTaskHeaders,
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Allows you to delete a task',
      description: 'Allows you to delete a specific task',
      operationId: 'deleteTask',
      security: [{ OAuth2: ['projects'] }],
    },
  })
  .get('/Projects/:projectId/Time', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getTimeEntriesParams,
    query: ProjectsModel.getTimeEntriesQuery,
    headers: ProjectsModel.getTimeEntriesHeaders,
    response: { 200: 'TimeEntries', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Retrieves all time entries associated with a specific project',
      description: 'Allows you to retrieve the time entries associated with a specific project',
      operationId: 'getTimeEntries',
      security: [{ OAuth2: ['projects', 'projects.read'] }],
    },
  })
  .post('/Projects/:projectId/Time', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.createTimeEntryParams,
    headers: ProjectsModel.createTimeEntryHeaders,
    body: 'TimeEntryCreateOrUpdate',
    response: { 200: 'TimeEntry', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Creates a time entry for a specific project',
      description: 'Allows you to create a specific task',
      operationId: 'createTimeEntry',
      security: [{ OAuth2: ['projects'] }],
    },
  })
  .get('/Projects/:projectId/Time/:timeEntryId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.getTimeEntryParams,
    headers: ProjectsModel.getTimeEntryHeaders,
    response: { 200: 'TimeEntry', 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Retrieves a single time entry for a specific project',
      description: 'Allows you to get a single time entry in a project',
      operationId: 'getTimeEntry',
      security: [{ OAuth2: ['projects', 'projects.read'] }],
    },
  })
  .put('/Projects/:projectId/Time/:timeEntryId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.updateTimeEntryParams,
    headers: ProjectsModel.updateTimeEntryHeaders,
    body: 'TimeEntryCreateOrUpdate',
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Updates a time entry for a specific project',
      description: 'Allows you to update time entry in a project',
      operationId: 'updateTimeEntry',
      security: [{ OAuth2: ['projects'] }],
    },
  })
  .delete('/Projects/:projectId/Time/:timeEntryId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ProjectsModel.deleteTimeEntryParams,
    headers: ProjectsModel.deleteTimeEntryHeaders,
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Project'],
      summary: 'Deletes a time entry for a specific project',
      description: 'Allows you to delete a specific time entry',
      operationId: 'deleteTimeEntry',
      security: [{ OAuth2: ['projects'] }],
    },
  })
