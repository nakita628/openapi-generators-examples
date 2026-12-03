import { Elysia, t } from 'elysia'
import {
  AddResourceMemberRequestBodySchema,
  ErrorSchema,
  LabelSchema,
  LabelMappingSchema,
  LabelResponseSchema,
  LabelsSchema,
  LabelsResponseSchema,
  LinkSchema,
  LinksSchema,
  LogEventSchema,
  LogsSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  RunSchema,
  RunManuallySchema,
  RunsSchema,
  TaskSchema,
  TaskCreateRequestSchema,
  TaskStatusTypeSchema,
  TaskUpdateRequestSchema,
  TasksSchema,
  UserResponseSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    AddResourceMemberRequestBody: AddResourceMemberRequestBodySchema,
    Error: ErrorSchema,
    Label: LabelSchema,
    LabelMapping: LabelMappingSchema,
    LabelResponse: LabelResponseSchema,
    Labels: LabelsSchema,
    LabelsResponse: LabelsResponseSchema,
    Link: LinkSchema,
    Links: LinksSchema,
    LogEvent: LogEventSchema,
    Logs: LogsSchema,
    ResourceMember: ResourceMemberSchema,
    ResourceMembers: ResourceMembersSchema,
    ResourceOwner: ResourceOwnerSchema,
    ResourceOwners: ResourceOwnersSchema,
    Run: RunSchema,
    RunManually: RunManuallySchema,
    Runs: RunsSchema,
    Task: TaskSchema,
    TaskCreateRequest: TaskCreateRequestSchema,
    TaskStatusType: TaskStatusTypeSchema,
    TaskUpdateRequest: TaskUpdateRequestSchema,
    Tasks: TasksSchema,
    UserResponse: UserResponseSchema,
  })
  .get('/tasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TasksModel.GetTasksQuery,
    headers: TasksModel.GetTasksHeaders,
    response: { 200: 'Tasks', default: 'Error' },
    detail: { tags: ['Tasks'], summary: 'List all tasks', operationId: 'GetTasks' },
  })
  .post('/tasks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TasksModel.PostTasksHeaders,
    body: 'TaskCreateRequest',
    response: { 201: 'Task', default: 'Error' },
    detail: { tags: ['Tasks'], summary: 'Create a new task', operationId: 'PostTasks' },
  })
  .get('/tasks/:taskID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDParams,
    headers: TasksModel.GetTasksIDHeaders,
    response: { 200: 'Task', default: 'Error' },
    detail: { tags: ['Tasks'], summary: 'Retrieve a task', operationId: 'GetTasksID' },
  })
  .delete('/tasks/:taskID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDParams,
    headers: TasksModel.DeleteTasksIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Delete a task',
      description: 'Deletes a task and all associated records',
      operationId: 'DeleteTasksID',
    },
  })
  .patch('/tasks/:taskID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PatchTasksIDParams,
    headers: TasksModel.PatchTasksIDHeaders,
    body: 'TaskUpdateRequest',
    response: { 200: 'Task', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Update a task',
      description: 'Update a task. This will cancel all queued runs.',
      operationId: 'PatchTasksID',
    },
  })
  .get('/tasks/:taskID/labels', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDLabelsParams,
    headers: TasksModel.GetTasksIDLabelsHeaders,
    response: { 200: 'LabelsResponse', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'List all labels for a task',
      operationId: 'GetTasksIDLabels',
    },
  })
  .post('/tasks/:taskID/labels', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDLabelsParams,
    headers: TasksModel.PostTasksIDLabelsHeaders,
    body: 'LabelMapping',
    response: { 201: 'LabelResponse', default: 'Error' },
    detail: { tags: ['Tasks'], summary: 'Add a label to a task', operationId: 'PostTasksIDLabels' },
  })
  .delete('/tasks/:taskID/labels/:labelID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDLabelsIDParams,
    headers: TasksModel.DeleteTasksIDLabelsIDHeaders,
    response: { 204: t.Void(), 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Delete a label from a task',
      operationId: 'DeleteTasksIDLabelsID',
    },
  })
  .get('/tasks/:taskID/logs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDLogsParams,
    headers: TasksModel.GetTasksIDLogsHeaders,
    response: { 200: 'Logs', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a task',
      operationId: 'GetTasksIDLogs',
    },
  })
  .get('/tasks/:taskID/members', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDMembersParams,
    headers: TasksModel.GetTasksIDMembersHeaders,
    response: { 200: 'ResourceMembers', default: 'Error' },
    detail: { tags: ['Tasks'], summary: 'List all task members', operationId: 'GetTasksIDMembers' },
  })
  .post('/tasks/:taskID/members', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDMembersParams,
    headers: TasksModel.PostTasksIDMembersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceMember', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Add a member to a task',
      operationId: 'PostTasksIDMembers',
    },
  })
  .delete('/tasks/:taskID/members/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDMembersIDParams,
    headers: TasksModel.DeleteTasksIDMembersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Remove a member from a task',
      operationId: 'DeleteTasksIDMembersID',
    },
  })
  .get('/tasks/:taskID/owners', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDOwnersParams,
    headers: TasksModel.GetTasksIDOwnersHeaders,
    response: { 200: 'ResourceOwners', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'List all owners of a task',
      operationId: 'GetTasksIDOwners',
    },
  })
  .post('/tasks/:taskID/owners', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDOwnersParams,
    headers: TasksModel.PostTasksIDOwnersHeaders,
    body: 'AddResourceMemberRequestBody',
    response: { 201: 'ResourceOwner', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Add an owner to a task',
      operationId: 'PostTasksIDOwners',
    },
  })
  .delete('/tasks/:taskID/owners/:userID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDOwnersIDParams,
    headers: TasksModel.DeleteTasksIDOwnersIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Remove an owner from a task',
      operationId: 'DeleteTasksIDOwnersID',
    },
  })
  .get('/tasks/:taskID/runs', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDRunsParams,
    query: TasksModel.GetTasksIDRunsQuery,
    headers: TasksModel.GetTasksIDRunsHeaders,
    response: { 200: 'Runs', default: 'Error' },
    detail: { tags: ['Tasks'], summary: 'List runs for a task', operationId: 'GetTasksIDRuns' },
  })
  .post('/tasks/:taskID/runs', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDRunsParams,
    headers: TasksModel.PostTasksIDRunsHeaders,
    body: 'RunManually',
    response: { 201: 'Run', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Manually start a task run, overriding the current schedule',
      operationId: 'PostTasksIDRuns',
    },
  })
  .get('/tasks/:taskID/runs/:runID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDRunsIDParams,
    headers: TasksModel.GetTasksIDRunsIDHeaders,
    response: { 200: 'Run', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Retrieve a single run for a task',
      operationId: 'GetTasksIDRunsID',
    },
  })
  .delete('/tasks/:taskID/runs/:runID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.DeleteTasksIDRunsIDParams,
    headers: TasksModel.DeleteTasksIDRunsIDHeaders,
    response: { 204: t.Void(), default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Cancel a running task',
      operationId: 'DeleteTasksIDRunsID',
    },
  })
  .get('/tasks/:taskID/runs/:runID/logs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTasksIDRunsIDLogsParams,
    headers: TasksModel.GetTasksIDRunsIDLogsHeaders,
    response: { 200: 'Logs', default: 'Error' },
    detail: {
      tags: ['Tasks'],
      summary: 'Retrieve all logs for a run',
      operationId: 'GetTasksIDRunsIDLogs',
    },
  })
  .post('/tasks/:taskID/runs/:runID/retry', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.PostTasksIDRunsIDRetryParams,
    headers: TasksModel.PostTasksIDRunsIDRetryHeaders,
    response: { 200: 'Run', default: 'Error' },
    detail: { tags: ['Tasks'], summary: 'Retry a task run', operationId: 'PostTasksIDRunsIDRetry' },
  })
