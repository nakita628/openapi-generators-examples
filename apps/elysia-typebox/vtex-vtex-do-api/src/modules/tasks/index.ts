import { Elysia } from 'elysia'
import {
  AddCommentRequestSchema,
  AssigneeSchema,
  EditTaskRequestSchema,
  FollowerSchema,
  NewTaskRequestSchema,
  TargetSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    AddCommentRequest: AddCommentRequestSchema,
    Assignee: AssigneeSchema,
    EditTaskRequest: EditTaskRequestSchema,
    Follower: FollowerSchema,
    NewTaskRequest: NewTaskRequestSchema,
    Target: TargetSchema,
  })
  .get('/tasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TasksModel.ListtasksbyassigneeQuery,
    headers: TasksModel.ListtasksbyassigneeHeaders,
    response: { 200: TasksModel.ListtasksbyassigneeResponse200 },
    detail: {
      tags: ['Task'],
      summary: 'List tasks',
      description:
        'This endpoint allows you to filter tasks. You can choose between the following filtering options: \r\n\r\n- **Assignees:** using `assignee.email` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?assignee.email={{person@email.com}}&status={{open}}`. \r\n\r\n- **Targets:** using `targetId` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?target.id={{name}}&status={{open}}`. \r\n\r\n- **Paged tasks:** using `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?page={{1}}&perPage={{10}}&status=;{{-Closed}}`. \r\n\r\n- **Context:** using `context`, `page`, `perPage` and `status`. Example: `https://{{accountName}}.{{environment}}.com.br/api/do/tasks?context={{context}}&page={{1}}&perPage={{10}}&status={{-Closed}}`.',
      operationId: 'Listtasksbyassignee',
    },
  })
  .post('/tasks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TasksModel.NewTaskHeaders,
    body: 'NewTaskRequest',
    response: { 200: TasksModel.NewTaskResponse200 },
    detail: {
      tags: ['Task'],
      summary: 'Create Task',
      description: 'Creates a new task in VTEX DO.',
      operationId: 'NewTask',
    },
  })
  .get('/tasks/:taskId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTaskParams,
    headers: TasksModel.GetTaskHeaders,
    response: { 200: TasksModel.GetTaskResponse200 },
    detail: {
      tags: ['Task'],
      summary: 'Retrieve Task',
      description: 'Retrieves a given task, filtering by `taskId`.',
      operationId: 'GetTask',
    },
  })
  .put('/tasks/:taskId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.EditTaskParams,
    headers: TasksModel.EditTaskHeaders,
    body: 'EditTaskRequest',
    response: { 200: TasksModel.EditTaskResponse200 },
    detail: {
      tags: ['Task'],
      summary: 'Update Task',
      description: "Updates a given task's status, for example, filtering by `taskId`.",
      operationId: 'EditTask',
    },
  })
  .post('/tasks/:taskId/comments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.AddCommentParams,
    headers: TasksModel.AddCommentHeaders,
    body: 'AddCommentRequest',
    response: { 200: TasksModel.AddCommentResponse200 },
    detail: {
      tags: ['Task'],
      summary: 'Add Comment on a Task',
      description: 'Adds a comment to a given task, filtering by `taskId`.',
      operationId: 'AddComment',
    },
  })
