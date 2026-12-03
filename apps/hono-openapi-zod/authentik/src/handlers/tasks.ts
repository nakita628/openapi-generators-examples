import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GlobalTaskStatusSchema,
  PaginatedScheduleListSchema,
  PaginatedTaskListSchema,
  PatchedScheduleRequestSchema,
  ScheduleSchema,
  ScheduleRequestSchema,
  TaskSchema,
  TaskAggregatedStatusEnumSchema,
  TaskStatusEnumSchema,
  WorkerSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
} from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks/schedules/',
    describeRoute({
      operationId: 'tasks_schedules_list',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedScheduleListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        actor_name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        paused: z.stringbool().exactOptional(),
        rel_obj_content_type__app_label: z.string().exactOptional(),
        rel_obj_content_type__model: z.string().exactOptional(),
        rel_obj_id: z.string().exactOptional(),
        rel_obj_id__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/schedules/:id/',
    describeRoute({
      operationId: 'tasks_schedules_retrieve',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScheduleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/tasks/schedules/:id/',
    describeRoute({
      operationId: 'tasks_schedules_update',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScheduleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', ScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tasks/schedules/:id/',
    describeRoute({
      operationId: 'tasks_schedules_partial_update',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ScheduleSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', PatchedScheduleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/schedules/:id/send/',
    describeRoute({
      operationId: 'tasks_schedules_send_create',
      description: 'Trigger this schedule now',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Schedule sent successfully' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
        '404': { description: 'Schedule not found' },
        '500': { description: 'Failed to send schedule' },
      },
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/tasks/',
    describeRoute({
      operationId: 'tasks_tasks_list',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaginatedTaskListSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      z.object({
        actor_name: z.string().exactOptional(),
        aggregated_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TaskAggregatedStatusEnumSchema),
          )
          .exactOptional(),
        message_id: z.uuid().exactOptional(),
        message_id__in: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        ordering: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        queue_name: z.string().exactOptional(),
        rel_obj_content_type__app_label: z.string().exactOptional(),
        rel_obj_content_type__model: z.string().exactOptional(),
        rel_obj_id: z.string().exactOptional(),
        rel_obj_id__isnull: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
        state: TaskStatusEnumSchema.meta({ description: 'Task status\n\n' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/tasks/:message_id/',
    describeRoute({
      operationId: 'tasks_tasks_retrieve',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TaskSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', z.object({ message_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tasks/tasks/:message_id/retry/',
    describeRoute({
      operationId: 'tasks_tasks_retry_create',
      description: 'Retry task',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Task retried successfully' },
        '400': { description: 'Task is not in a retryable state' },
        '403': GenericErrorResponseResponse,
        '404': { description: 'Task not found' },
      },
    }),
    validator('param', z.object({ message_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/tasks/status/',
    describeRoute({
      operationId: 'tasks_tasks_status_retrieve',
      description: 'Global status summary for all tasks',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GlobalTaskStatusSchema) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tasks/workers/',
    describeRoute({
      operationId: 'tasks_workers_list',
      description: 'Get currently connected worker count.',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(WorkerSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
