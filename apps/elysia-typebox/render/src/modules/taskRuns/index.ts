import { Elysia, t } from 'elysia'
import { CursorSchema, ErrorSchema, TaskRunWithCursorSchema } from '../../components/schemas'
import { TaskRunsModel } from './model'

export const taskRuns = new Elysia()
  .model({ Cursor: CursorSchema, Error: ErrorSchema, TaskRunWithCursor: TaskRunWithCursorSchema })
  .get('/task-runs', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskRunsModel.listTaskRunsQuery,
    response: {
      200: TaskRunsModel.listTaskRunsResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Tasks'],
      summary: 'List task runs',
      description:
        'List task runs that match the provided filters. If no filters are provided, all task runs accessible by the authenticated user are returned.',
      operationId: 'listTaskRuns',
    },
  })
  .post('/task-runs', ({ body }) => { throw new Error('Not implemented') }, {
    body: TaskRunsModel.createTaskBody,
    response: {
      202: TaskRunsModel.createTaskResponse202,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Tasks'],
      summary: 'Run task',
      description:
        'Kicks off a run of the workflow task with the provided ID, passing the provided input data.',
      operationId: 'createTask',
    },
  })
  .get('/task-runs/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TaskRunsModel.streamTaskRunsEventsQuery,
    headers: TaskRunsModel.streamTaskRunsEventsHeaders,
    response: {
      200: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Tasks'],
      summary: 'Stream realtime events (SSE)',
      description:
        'Establishes a unidirectional event stream. The server sends events as lines\nformatted per the SSE spec. Clients should set `Accept: text/event-stream`\nand keep the connection open.\n\nThe server sends a `task.completed` event whenever a requested task run reaches\nany terminal state (`completed`, `failed`, or `canceled`).\nThe `status` field of the payload indicates which state was reached.\n\nThe server automatically closes the stream in the following cases:\n\n- All requested task runs have reached a terminal state.\n- The stream has not sent any events for 30 minutes.\n\nFor tasks with a timeout higher than 30 minutes, waiting clients should fall back\nto polling with the [Retrieve task run](https://api-docs.render.com/reference/gettaskrun)\nendpoint.\n',
      operationId: 'streamTaskRunsEvents',
    },
  })
  .get('/task-runs/:taskRunId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaskRunsModel.getTaskRunParams,
    response: {
      200: TaskRunsModel.getTaskRunResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Tasks'],
      summary: 'Retrieve task run',
      description: 'Retrieve the workflow task run with the provided ID.',
      operationId: 'getTaskRun',
    },
  })
  .delete('/task-runs/:taskRunId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TaskRunsModel.cancelTaskRunParams,
    response: {
      204: t.Void(),
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: 'Error',
      500: 'Error',
      503: 'Error',
    },
    detail: {
      tags: ['Workflow Tasks'],
      summary: 'Cancel task run',
      description: 'Cancel a running task run with the provided ID.',
      operationId: 'cancelTaskRun',
    },
  })
