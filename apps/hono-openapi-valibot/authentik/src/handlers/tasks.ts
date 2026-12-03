import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          actor_name: v.string(),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          paused: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          rel_obj_content_type__app_label: v.string(),
          rel_obj_content_type__model: v.string(),
          rel_obj_id: v.string(),
          rel_obj_id__isnull: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
        }),
      ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.partial(
        v.object({
          actor_name: v.string(),
          aggregated_status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TaskAggregatedStatusEnumSchema),
          ),
          message_id: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          message_id__in: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
          ),
          ordering: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          queue_name: v.string(),
          rel_obj_content_type__app_label: v.string(),
          rel_obj_content_type__model: v.string(),
          rel_obj_id: v.string(),
          rel_obj_id__isnull: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
          state: v.pipe(TaskStatusEnumSchema, v.description('Task status\n\n')),
        }),
      ),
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
    validator(
      'param',
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
          content: { 'application/json': { schema: resolver(v.array(WorkerSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
