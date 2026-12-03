import { Elysia } from 'elysia'
import { CursorSchema, ErrorSchema, TaskWithCursorSchema } from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({ Cursor: CursorSchema, Error: ErrorSchema, TaskWithCursor: TaskWithCursorSchema })
  .get('/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.listTasksQuery,
    response: {
      200: TasksModel.listTasksResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Tasks'],
      summary: 'List tasks',
      description:
        'List workflow tasks that match the provided filters. If no filters are provided, all task definitions accessible by the authenticated user are returned.',
      operationId: 'listTasks',
    },
  })
  .get('/tasks/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.getTaskParams,
    response: {
      200: TasksModel.getTaskResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Tasks'],
      summary: 'Retrieve task',
      description: 'Retrieve the workflow task with the provided ID.',
      operationId: 'getTask',
    },
  })
