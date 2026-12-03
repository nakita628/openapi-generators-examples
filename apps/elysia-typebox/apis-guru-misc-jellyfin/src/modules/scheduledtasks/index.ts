import { Elysia, t } from 'elysia'
import {
  DayOfWeekSchema,
  ProblemDetailsSchema,
  TaskCompletionStatusSchema,
  TaskInfoSchema,
  TaskResultSchema,
  TaskStateSchema,
  TaskTriggerInfoSchema,
} from '../../components/schemas'
import { ScheduledtasksModel } from './model'

export const scheduledtasks = new Elysia()
  .model({
    DayOfWeek: DayOfWeekSchema,
    ProblemDetails: ProblemDetailsSchema,
    TaskCompletionStatus: TaskCompletionStatusSchema,
    TaskInfo: TaskInfoSchema,
    TaskResult: TaskResultSchema,
    TaskState: TaskStateSchema,
    TaskTriggerInfo: TaskTriggerInfoSchema,
  })
  .get('/ScheduledTasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScheduledtasksModel.GetTasksQuery,
    response: { 200: ScheduledtasksModel.GetTasksResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ScheduledTasks'],
      summary: 'Get tasks.',
      operationId: 'GetTasks',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/ScheduledTasks/Running/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduledtasksModel.StartTaskParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['ScheduledTasks'],
      summary: 'Start specified task.',
      operationId: 'StartTask',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .delete('/ScheduledTasks/Running/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduledtasksModel.StopTaskParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['ScheduledTasks'],
      summary: 'Stop specified task.',
      operationId: 'StopTask',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/ScheduledTasks/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduledtasksModel.GetTaskParams,
    response: { 200: 'TaskInfo', 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['ScheduledTasks'],
      summary: 'Get task by id.',
      operationId: 'GetTask',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/ScheduledTasks/:taskId/Triggers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScheduledtasksModel.UpdateTaskParams,
    body: ScheduledtasksModel.UpdateTaskBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['ScheduledTasks'],
      summary: 'Update specified task triggers.',
      operationId: 'UpdateTask',
      security: [{ CustomAuthentication: [] }],
    },
  })
