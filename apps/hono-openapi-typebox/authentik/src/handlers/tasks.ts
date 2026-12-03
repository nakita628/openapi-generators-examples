import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const tasksHandler = new Hono()
  .get(
    '/tasks/schedules/',
    describeRoute({
      operationId: 'tasks_schedules_list',
      tags: ['tasks'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedScheduleListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actor_name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          paused: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          rel_obj_content_type__app_label: Type.Optional(Type.String()),
          rel_obj_content_type__model: Type.Optional(Type.String()),
          rel_obj_id: Type.Optional(Type.String()),
          rel_obj_id__isnull: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScheduleSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScheduleSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(ScheduleRequestSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScheduleSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedScheduleRequestSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedTaskListSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          actor_name: Type.Optional(Type.String()),
          aggregated_status: Type.Optional(Type.Array(TaskAggregatedStatusEnumSchema)),
          message_id: Type.Optional(Type.String({ format: 'uuid' })),
          message_id__in: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          queue_name: Type.Optional(Type.String()),
          rel_obj_content_type__app_label: Type.Optional(Type.String()),
          rel_obj_content_type__model: Type.Optional(Type.String()),
          rel_obj_id: Type.Optional(Type.String()),
          rel_obj_id__isnull: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search: Type.Optional(Type.String()),
          state: Type.Optional(TaskStatusEnumSchema),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TaskSchema)) } },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ message_id: Type.String({ format: 'uuid' }) })),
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
      toStandardSchemaV1(Type.Object({ message_id: Type.String({ format: 'uuid' }) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GlobalTaskStatusSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(WorkerSchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
