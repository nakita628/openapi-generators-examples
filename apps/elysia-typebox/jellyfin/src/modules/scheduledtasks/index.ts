import { Elysia, t } from 'elysia'
import {
  DayOfWeekSchema,
  ProblemDetailsSchema,
  TaskCompletionStatusSchema,
  TaskInfoSchema,
  TaskResultSchema,
  TaskStateSchema,
  TaskTriggerInfoSchema,
  TaskTriggerInfoTypeSchema,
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
    TaskTriggerInfoType: TaskTriggerInfoTypeSchema,
  })
  .get('/ScheduledTasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScheduledtasksModel.GetTasksQuery,
    response: {
      200: ScheduledtasksModel.GetTasksResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['ScheduledTask'],
      summary: 'Get tasks.',
      operationId: 'GetTasks',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/ScheduledTasks/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduledtasksModel.GetTaskParams,
    response: {
      200: 'TaskInfo',
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['ScheduledTask'],
      summary: 'Get task by id.',
      operationId: 'GetTask',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/ScheduledTasks/:taskId/Triggers', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScheduledtasksModel.UpdateTaskParams,
    body: ScheduledtasksModel.UpdateTaskBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['ScheduledTask'],
      summary: 'Update specified task triggers.',
      operationId: 'UpdateTask',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/ScheduledTasks/Running/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduledtasksModel.StartTaskParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['ScheduledTask'],
      summary: 'Start specified task.',
      operationId: 'StartTask',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .delete('/ScheduledTasks/Running/:taskId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScheduledtasksModel.StopTaskParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['ScheduledTask'],
      summary: 'Stop specified task.',
      operationId: 'StopTask',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
