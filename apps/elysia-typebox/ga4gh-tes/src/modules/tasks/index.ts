import { Elysia } from 'elysia'
import {
  TesCreateTaskResponseSchema,
  TesExecutorSchema,
  TesExecutorLogSchema,
  TesFileTypeSchema,
  TesInputSchema,
  TesListTasksResponseSchema,
  TesOutputSchema,
  TesOutputFileLogSchema,
  TesResourcesSchema,
  TesStateSchema,
  TesTaskSchema,
  TesTaskLogSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    TesCreateTaskResponse: TesCreateTaskResponseSchema,
    TesExecutor: TesExecutorSchema,
    TesExecutorLog: TesExecutorLogSchema,
    TesFileType: TesFileTypeSchema,
    TesInput: TesInputSchema,
    TesListTasksResponse: TesListTasksResponseSchema,
    TesOutput: TesOutputSchema,
    TesOutputFileLog: TesOutputFileLogSchema,
    TesResources: TesResourcesSchema,
    TesState: TesStateSchema,
    TesTask: TesTaskSchema,
    TesTaskLog: TesTaskLogSchema,
  })
  .get('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.ListTasksQuery,
    response: { 200: 'TesListTasksResponse' },
    detail: {
      tags: ['TaskService'],
      summary: 'ListTasks',
      description:
        'List tasks tracked by the TES server. This includes queued, active and completed tasks.\nHow long completed tasks are stored by the system may be dependent on the underlying\nimplementation.',
      operationId: 'ListTasks',
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    },
  })
  .post('/tasks', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TesTask',
    response: { 200: 'TesCreateTaskResponse' },
    detail: {
      tags: ['TaskService'],
      summary: 'CreateTask',
      description:
        'Create a new task. The user provides a Task document, which the server\nuses as a basis and adds additional fields.',
      operationId: 'CreateTask',
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    },
  })
  .get('/tasks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TasksModel.GetTaskParams,
    query: TasksModel.GetTaskQuery,
    response: { 200: 'TesTask' },
    detail: {
      tags: ['TaskService'],
      summary: 'GetTask',
      description: 'Get a single task, based on providing the exact task ID string.',
      operationId: 'GetTask',
      security: [{ BearerAuth: [] }, { BasicAuth: [] }],
    },
  })
