import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  GenericErrorSchema,
  GlobalTaskStatusSchema,
  LastTaskStatusEnumSchema,
  LogEventSchema,
  LogLevelEnumSchema,
  PaginatedScheduleListSchema,
  PaginatedTaskListSchema,
  PaginationSchema,
  PatchedScheduleRequestSchema,
  ScheduleSchema,
  ScheduleRequestSchema,
  TaskSchema,
  TaskAggregatedStatusEnumSchema,
  TaskStatusEnumSchema,
  ValidationErrorSchema,
  WorkerSchema,
} from '../../components/schemas'
import { TasksModel } from './model'

export const tasks = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    GenericError: GenericErrorSchema,
    GlobalTaskStatus: GlobalTaskStatusSchema,
    LastTaskStatusEnum: LastTaskStatusEnumSchema,
    LogEvent: LogEventSchema,
    LogLevelEnum: LogLevelEnumSchema,
    PaginatedScheduleList: PaginatedScheduleListSchema,
    PaginatedTaskList: PaginatedTaskListSchema,
    Pagination: PaginationSchema,
    PatchedScheduleRequest: PatchedScheduleRequestSchema,
    Schedule: ScheduleSchema,
    ScheduleRequest: ScheduleRequestSchema,
    Task: TaskSchema,
    TaskAggregatedStatusEnum: TaskAggregatedStatusEnumSchema,
    TaskStatusEnum: TaskStatusEnumSchema,
    ValidationError: ValidationErrorSchema,
    Worker: WorkerSchema,
  })
  .get('/tasks/schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.tasks_schedules_listQuery,
    response: { 200: 'PaginatedScheduleList', 400: 'ValidationError', 403: 'GenericError' },
    detail: { tags: ['tasks'], operationId: 'tasks_schedules_list', security: [{ authentik: [] }] },
  })
  .get('/tasks/schedules/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_schedules_retrieveParams,
    response: { 200: 'Schedule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_schedules_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/tasks/schedules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_schedules_updateParams,
    body: 'ScheduleRequest',
    response: { 200: 'Schedule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_schedules_update',
      security: [{ authentik: [] }],
    },
  })
  .patch('/tasks/schedules/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_schedules_partial_updateParams,
    body: 'PatchedScheduleRequest',
    response: { 200: 'Schedule', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['tasks'],
      operationId: 'tasks_schedules_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/tasks/schedules/:id/send', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_schedules_send_createParams,
    response: {
      204: t.Void(),
      400: 'ValidationError',
      403: 'GenericError',
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['tasks'],
      description: 'Trigger this schedule now',
      operationId: 'tasks_schedules_send_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/tasks/tasks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TasksModel.tasks_tasks_listQuery,
    response: { 200: 'PaginatedTaskList', 400: 'ValidationError', 403: 'GenericError' },
    detail: { tags: ['tasks'], operationId: 'tasks_tasks_list', security: [{ authentik: [] }] },
  })
  .get('/tasks/tasks/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_tasks_retrieveParams,
    response: { 200: 'Task', 400: 'ValidationError', 403: 'GenericError' },
    detail: { tags: ['tasks'], operationId: 'tasks_tasks_retrieve', security: [{ authentik: [] }] },
  })
  .post('/tasks/tasks/:message_id/retry', ({ params }) => { throw new Error('Not implemented') }, {
    params: TasksModel.tasks_tasks_retry_createParams,
    response: { 204: t.Void(), 400: t.Void(), 403: 'GenericError', 404: t.Void() },
    detail: {
      tags: ['tasks'],
      description: 'Retry task',
      operationId: 'tasks_tasks_retry_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/tasks/tasks/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GlobalTaskStatus', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['tasks'],
      description: 'Global status summary for all tasks',
      operationId: 'tasks_tasks_status_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .get('/tasks/workers', () => { throw new Error('Not implemented') }, {
    response: {
      200: TasksModel.tasks_workers_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['tasks'],
      description: 'Get currently connected worker count.',
      operationId: 'tasks_workers_list',
      security: [{ authentik: [] }],
    },
  })
